
import { useState } from "react";

import BFSGrid from "../visualization/bfs/grid/bfsgrid";
import AStarVisualizer from "../visualization/astar/grid/AStarGrid";

import "./ExplorePage.css";

function ExplorePage() {

    const [algorithm, setAlgorithm] = useState("bfs");

    return (
        <main className="explore-page">

            <div className="explore-algorithm-selector">

                <button
                    className={algorithm === "bfs" ? "selected" : ""}
                    onClick={() => setAlgorithm("bfs")}
                >
                    Breadth-First Search
                </button>

                <button
                    className={algorithm === "astar" ? "selected" : ""}
                    onClick={() => setAlgorithm("astar")}
                >
                    A* Search
                </button>

            </div>

            {algorithm === "bfs"
                ? <BFSGrid />
                : <AStarVisualizer />
            }

        </main>
    );
}

export default ExplorePage;
