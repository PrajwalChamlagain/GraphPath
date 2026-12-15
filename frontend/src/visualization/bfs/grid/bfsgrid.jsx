
import { useState, useEffect } from "react";

import Grid from "../../../components/Explore/Grid/Grid";
import gridBFS from "../../../algorithms/bfsGrid";


const ROWS = 12;
const COLS = 12;


const createInitialGrid = () => {
    return Array.from({ length: ROWS }, (_, row) =>
        Array.from({ length: COLS }, (_, col) => ({
            row,
            col,
            isWall: false,
            isStart: false,
            isEnd: false,
            isVisited: false,
            isPath: false,
        }))
    );
};

function BFSGrid() {


    const [grid, setGrid] = useState(createInitialGrid);


    const [start, setStart] = useState(null);
    const [end, setEnd] = useState(null);


    const [mode, setMode] = useState("wall");


    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [path, setPath] = useState([]);


    const [speed, setSpeed] = useState(100);


    const handleStart = () => {
        if (!start || !end || isRunning) return;


        const cleanGrid = grid.map(row =>
            row.map(cell => ({
                ...cell,
                isVisited: false,
                isPath: false,
            }))
        );

        setGrid(cleanGrid);
        setPath([]);


        const result = gridBFS(cleanGrid, start, end);


        setSteps(result.steps);
        setCurrentStep(0);
        setPath(result.path ?? []);


        setIsRunning(result.steps.length > 0);
    };


    useEffect(() => {

        if (!isRunning) return;

        if (currentStep >= steps.length) {
            const pathCells = new Set(path.map(({ row, col }) => `${row}-${col}`));
            setGrid(previousGrid =>
                previousGrid.map(row => row.map(cell => ({
                    ...cell,
                    isPath: pathCells.has(`${cell.row}-${cell.col}`),
                    isCurrent: false,
                })))
            );
            setIsRunning(false);
            return;
        }

        const timer = setTimeout(() => {

            const step = steps[currentStep];

            setGrid(previousGrid =>
                previousGrid.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {

                        const isVisited = step.visited.some(
                            position =>
                                position.row === rowIndex &&
                                position.col === colIndex
                        );

                        return {
                            ...cell,
                            isVisited: cell.isVisited || isVisited,
                            isCurrent:
                                !cell.isStart &&
                                !cell.isEnd &&
                                step.current.row === rowIndex &&
                                step.current.col === colIndex,
                        };
                    })
                )
            );

            setCurrentStep(prev => prev + 1);

        }, speed);

        return () => clearTimeout(timer);

    }, [isRunning, currentStep, steps, speed, path]);

    /* */
    const handleReset = () => {

        setIsRunning(false);
        setSteps([]);
        setCurrentStep(0);
        setPath([]);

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
        <div className="bfs-grid-container">

            <h1>Grid BFS Visualizer</h1>

            {/* CONTROLS */}

            <div className="controls">

                <button
                    onClick={() => setMode("wall")}
                    disabled={isRunning}
                >
                    Wall
                </button><br/>


                <button
                    onClick={() => setMode("start")}
                    disabled={isRunning}
                >
                    Start Node
                </button> <br/>

                <button
                    onClick={() => setMode("end")}
                    disabled={isRunning}
                >
                    End Node
                </button><br/>


                <button
                    onClick={handleStart}
                    disabled={!start || !end || isRunning}
                >
                    Start BFS
                </button><br/>


                <button onClick={handleReset}>
                    Reset
                </button><br/>


            </div>

            {/* ANIMATION SPEED */}

            <div>
                <label>Animation Speed: </label>

                <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={speed}
                    onChange={e => setSpeed(Number(e.target.value))}
                />
            </div>

            {/* GRID COMPONENT*/}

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
    );
}

export default BFSGrid;
