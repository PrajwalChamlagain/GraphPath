import { useEffect, useState } from "react";
import "./bfsVisualizer.css";
import BFS from "../../../algorithms/bfs";
                /*  GRAPH DIAGRAM  */
const vertices = [
  { id: "A", x: 380, y: 58 },
  { id: "B", x: 230, y: 170 },
  { id: "C", x: 530, y: 170 },
  { id: "D", x: 120, y: 292 },
  { id: "E", x: 340, y: 292 },
  { id: "F", x: 640, y: 292 },
];

const edges = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
];

const graph = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B"],
  E: ["B"],
  F: ["C"],
};
            /*FIND NODE */
const positions = Object.fromEntries(
  vertices.map(vertex => [vertex.id, vertex])
);

function BFSVisualizer() {
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(650);

  useEffect(() => {
    if (!isRunning) return undefined;
    const step = steps[currentStep];
    if (!step) return undefined;

    const timer = setTimeout(() => {
      const isLastStep = currentStep === steps.length - 1;
      setCurrentStep(index => index + 1);
      if (isLastStep) setIsRunning(false);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isRunning, speed, steps]);

  const handleStart = () => {
    const result = BFS(graph, "A");
    setSteps(result.steps);
    setCurrentStep(0);
    setIsRunning(result.steps.length > 0);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSteps([]);
    setCurrentStep(0);
  };
    const currentData = steps[currentStep] ?? steps[steps.length - 1]; // ?? -> nullish coalescing operator (basically if step[currentStep] exist then it will use it otherwise it use the last step)

    const visited = currentData?.visited ?? [];
    const active = steps[currentStep]?.current;

  return (
    <main className="bfs-graph-workspace">
      <header className="bfs-graph-header">
        <div>
          <span className="bfs-graph-eyebrow">GRAPH ALGORITHM VISUALIZER</span>
          <h1>Breadth-First Search</h1>
          <p>Follow BFS as it explores neighboring vertices level by level.</p>
        </div>
        <span className="bfs-graph-badge">UNDIRECTED GRAPH</span>
      </header>

      <section className="bfs-graph-panel" aria-label="BFS graph visualization">
        <div className="bfs-graph-toolbar">
          <div className="bfs-graph-actions">
            <button
              className="bfs-graph-run"
              onClick={handleStart}
              disabled={isRunning}
            >
              {isRunning ? "Running..." : "Run BFS"}
            </button>
            <button className="bfs-graph-reset" onClick={handleReset}>
              Reset
            </button>
          </div>

          <label className="bfs-graph-speed">
            Animation speed
            <input
              type="range"
              min="150"
              max="1200"
              step="50"
              value={speed}
              onChange={event => setSpeed(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="bfs-graph-canvas">
          <svg
            viewBox="0 0 760 350"
            role="img"
            aria-label={`Graph traversal. Visited vertices: ${visited.join(", ") || "none"}`}
          >
            {edges.map(([from, to]) => (
              <line
                key={`${from}-${to}`}
                x1={positions[from].x}
                y1={positions[from].y}
                x2={positions[to].x}
                y2={positions[to].y}
                className="bfs-graph-edge"
              />
            ))}

            {vertices.map(({ id, x, y }) => {
              const isVisited = visited.includes(id);
              const isActive = active === id;

              return (
                <g key={id} className="bfs-graph-node">
                  <circle
                    cx={x}
                    cy={y}
                    r="27"
                    className={[
                      "bfs-graph-node-circle",
                      isVisited && "visited",
                      isActive && "active",
                    ].filter(Boolean).join(" ")}
                  />
                  <text x={x} y={y} dy="0.35em">{id}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <footer className="bfs-graph-footer">
          <div className="bfs-graph-legend">
            <span><i className="bfs-graph-legend-unvisited" />Unvisited</span>
            <span><i className="bfs-graph-legend-visited" />Visited</span>
            <span><i className="bfs-graph-legend-active" />Current</span>
          </div>
          <p aria-live="polite">
            {visited.length
              ? `Traversal: ${visited.join(" → ")}${active ? ` → ${active}` : ""}`
              : "Start at vertex A to see the traversal order."}
          </p>
        </footer>
      </section>
    </main>
  );
}

export default BFSVisualizer;
