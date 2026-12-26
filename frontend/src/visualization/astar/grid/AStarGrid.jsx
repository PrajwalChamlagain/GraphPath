
import { useState, useEffect } from "react";

import Grid from "../../../components/Explore/Grid/Grid";
import AStarGrid from "../../../algorithms/astarGrid.js";

import "../../bfs/grid/BFSGrid.css";

const ROWS = 12;
const COLS = 12;

// Create initial grid
const createInitialGrid = () =>
    Array.from({ length: ROWS }, (_, row) =>
        Array.from({ length: COLS }, (_, col) => ({
            row,
            col,
            isWall: false,
            isStart: false,
            isEnd: false,
            isVisited: false,
            isPath: false,
            isCurrent: false,
        }))
    );

function AStarVisualizer() {

    const [grid, setGrid] = useState(createInitialGrid);

    const [start, setStart] = useState(null);
    const [end, setEnd] = useState(null);

    const [mode, setMode] = useState("wall");

    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);

    const [isRunning, setIsRunning] = useState(false);

    const [path, setPath] = useState([]);
    const [speed, setSpeed] = useState(100);

    const [searchResult, setSearchResult] = useState(null);

    // Start A* search
    const handleStart = () => {

        if (!start || !end || isRunning) return;

        // Clear previous visualization
        const cleanGrid = grid.map(row =>
            row.map(cell => ({
                ...cell,
                isVisited: false,
                isPath: false,
                isCurrent: false,
            }))
        );

        setGrid(cleanGrid);
        setPath([]);
        setSearchResult(null);

        // Run A* algorithm
        const result = AStarGrid(cleanGrid, start, end);

        setSteps(result.steps);
        setCurrentStep(0);
        setPath(result.path);

        setSearchResult({
            found: result.found,
            cost: result.cost,
        });

        setIsRunning(result.steps.length > 0);
    };

    // Animate algorithm steps
    useEffect(() => {

        if (!isRunning) return;

        // Animation finished
        if (currentStep >= steps.length) {

            const pathCells = new Set(
                path.map(({ row, col }) => `${row}-${col}`)
            );

            setGrid(previousGrid =>
                previousGrid.map(row =>
                    row.map(cell => ({
                        ...cell,
                        isPath: pathCells.has(
                            `${cell.row}-${cell.col}`
                        ),
                        isCurrent: false,
                    }))
                )
            );

            setIsRunning(false);
            return;
        }

        const timer = setTimeout(() => {

            const step = steps[currentStep];

            const visitedCells = new Set(
                step.visited.map(
                    position =>
                        `${position.row}-${position.col}`
                )
            );

            setGrid(previousGrid =>
                previousGrid.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {

                        const key = `${rowIndex}-${colIndex}`;

                        return {
                            ...cell,

                            isVisited:
                                cell.isVisited ||
                                visitedCells.has(key),

                            isCurrent:
                                !cell.isStart &&
                                !cell.isEnd &&
                                step.current.row === rowIndex &&
                                step.current.col === colIndex,
                        };
                    })
                )
            );

            setCurrentStep(previous => previous + 1);

        }, speed);

        return () => clearTimeout(timer);

    }, [isRunning, currentStep, steps, speed, path]);

    // Reset search visualization
    const handleReset = () => {

        setIsRunning(false);
        setSteps([]);
        setCurrentStep(0);
        setPath([]);
        setSearchResult(null);

        setGrid(previousGrid =>
            previousGrid.map(row =>
                row.map(cell => ({
                    ...cell,
                    isVisited: false,
                    isPath: false,
                    isCurrent: false,
                }))
            )
        );
    };

    return (
        <div className="bfs-workspace">

            <header className="bfs-header">
                <div>
                    <span className="bfs-eyebrow">
                        GRAPH ALGORITHM VISUALIZER
                    </span>

                    <h1>A* Search Algorithm</h1>

                    <p>
                        Find an efficient path using actual cost
                        and Manhattan distance.
                    </p>
                </div>

                <span className="grid-size">
                    12 × 12 GRID
                </span>
            </header>

            <section className="visualizer-panel">

                <div className="toolbar">

                    <div className="tool-group">

                        <span className="tool-label">
                            TOOLS
                        </span>

                        <button
                            className={`tool-button ${
                                mode === "start" ? "active" : ""
                            }`}
                            onClick={() => setMode("start")}
                            disabled={isRunning}
                        >
                            <span className="tool-dot start-dot" />
                            Start
                        </button>

                        <button
                            className={`tool-button ${
                                mode === "end" ? "active" : ""
                            }`}
                            onClick={() => setMode("end")}
                            disabled={isRunning}
                        >
                            <span className="tool-dot end-dot" />
                            End
                        </button>

                        <button
                            className={`tool-button ${
                                mode === "wall" ? "active" : ""
                            }`}
                            onClick={() => setMode("wall")}
                            disabled={isRunning}
                        >
                            <span className="tool-dot wall-dot" />
                            Wall
                        </button>

                    </div>

                    <div className="action-group">

                        <button
                            className="reset-button"
                            onClick={handleReset}
                        >
                            Reset Search
                        </button>

                        <button
                            className="run-button"
                            onClick={handleStart}
                            disabled={!start || !end || isRunning}
                        >
                            {isRunning ? "Running..." : "Run A*"}
                        </button>

                    </div>

                </div>

                <div className="grid-area">

                    <Grid
                        grid={grid}
                        setGrid={setGrid}
                        mode={mode}
                        start={start}
                        end={end}
                        setStart={setStart}
                        setEnd={setEnd}
                        isRunning={isRunning}
                    />

                </div>

                <div className="grid-footer">

                    <div className="legend">
                        <span><i className="legend-start" />Start</span>
                        <span><i className="legend-end" />End</span>
                        <span><i className="legend-wall" />Wall</span>
                        <span><i className="legend-visited" />Visited</span>
                        <span><i className="legend-path" />Shortest path</span>
                    </div>

                    <div className="speed-control">

                        <label htmlFor="astar-speed">
                            Animation speed
                        </label>

                        <input
                            id="astar-speed"
                            type="range"
                            min="10"
                            max="500"
                            step="10"
                            value={speed}
                            onChange={event =>
                                setSpeed(Number(event.target.value))
                            }
                        />

                    </div>

                </div>

            </section>

            {searchResult && !isRunning && (
                <p className="bfs-hint">
                    {searchResult.found
                        ? `Path found! Total cost: ${searchResult.cost}`
                        : "No path could be found."}
                </p>
            )}

            <p className="bfs-hint">
                Select a tool, create walls, choose start and end,
                then run A* to visualize the search.
            </p>

        </div>
    );
}

export default AStarVisualizer;
