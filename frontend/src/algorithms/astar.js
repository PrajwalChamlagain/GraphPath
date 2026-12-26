
import MinHeap from "../datastructure/minHeap.js";

/*
    A* SEARCH ALGORITHM

    f(n) = g(n) + h(n)

    graph: Weighted adjacency list
    start: Starting vertex
    end: Destination vertex
    heuristic: Estimated remaining cost

    Assumption: All edge costs are non-negative.
*/

function AStar(graph, start, end, heuristic = () => 0) {

    const openSet = new MinHeap();

    const gScore = new Map();
    const previous = {};

    const visited = new Set();
    const traversal = [];
    const steps = [];

    // Initialize starting vertex
    gScore.set(start, 0);
    previous[start] = null;

    openSet.insert(start, heuristic(start, end));

    // Track whether destination is actually reached
    let found = false;

    // Main A* loop
    while (!openSet.isEmpty()) {

        // Extract vertex with lowest f-score
        const entry = openSet.extractMin();
        const current = entry.value;

        const currentF =
            gScore.get(current) + heuristic(current, end);

        // Ignore outdated entries
        if (entry.priority > currentF) {
            continue;
        }

        visited.add(current);
        traversal.push(current);

        const neighbors = graph[current] ?? [];

        // Destination reached
        if (current === end) {

            found = true;

            steps.push({
                current,
                neighbors: [],
                visited: [...visited],
                openSet: openSet.heap.map(item => ({
                    node: item.value,
                    priority: item.priority,
                })),
            });

            break;
        }

        // Explore neighboring vertices
        for (const neighbor of neighbors) {

            const next = neighbor.node;
            const cost = neighbor.cost;

            const tentativeG =
                gScore.get(current) + cost;

            // Is this route cheaper?
            if (
                tentativeG <
                (gScore.get(next) ?? Infinity)
            ) {

                // Update parent
                previous[next] = current;

                // Update actual cost
                gScore.set(next, tentativeG);

                // Calculate f-score
                const fScore =
                    tentativeG + heuristic(next, end);

                // Add updated vertex to MinHeap
                openSet.insert(next, fScore);
            }
        }

        // Record algorithm progress
        steps.push({
            current,
            neighbors: neighbors.map(n => n.node),
            visited: [...visited],
            openSet: openSet.heap.map(item => ({
                node: item.value,
                priority: item.priority,
            })),
        });
    }

    // Reconstruct path
    const path = [];

    if (found) {

        let current = end;

        while (current !== null) {

            path.unshift(current);
            current = previous[current];
        }
    }

    return {
        traversal,
        steps,
        previous,
        path,
        found,
        cost: found ? gScore.get(end) : Infinity,
    };
}

export default AStar;
