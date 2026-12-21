
import MinHeap from "../datastructure/minHeap.js";

/*
    A* SEARCH ALGORITHM
    Uses a MinHeap (Priority Queue).

    f(n) = g(n) + h(n)

    graph: Weighted adjacency list
    start: Starting vertex
    end: Destination vertex
    heuristic: Estimated cost from a vertex to destination
*/

function AStar(graph, start, end, heuristic) {

    // Priority queue
    const openSet = new MinHeap();

    // Store the cheapest known costs
    const gScore = new Map();

    // Store the parent of each vertex
    const previous = {};

    // Track explored vertices
    const visited = new Set();

    const traversal = [];
    const steps = [];

    // Initialize starting vertex
    gScore.set(start, 0);
    previous[start] = null;

    openSet.insert(start, heuristic(start, end));

    // Main A* loop
    while (!openSet.isEmpty()) {

        // Get vertex with lowest priority
        const entry = openSet.extractMin();

        const current = entry.value;

        // Ignore outdated queue entries
        if (entry.priority !==
            gScore.get(current) + heuristic(current, end)) {
            continue;
        }

        visited.add(current);
        traversal.push(current);

        // Destination reached
        if (current === end) {
            break;
        }

        const neighbors = graph[current] ?? [];

        // Explore neighboring vertices
        for (const neighbor of neighbors) {

            const next = neighbor.node;
            const cost = neighbor.cost;

            // Calculate actual cost to neighbor
            const tentativeG =
                gScore.get(current) + cost;

            // Check whether this is a better route
            if (
                tentativeG <
                (gScore.get(next) ?? Infinity)
            ) {

                // Update parent
                previous[next] = current;

                // Update actual cost
                gScore.set(next, tentativeG);

                // Calculate estimated total cost
                const fScore =
                    tentativeG + heuristic(next, end);

                // Insert into priority queue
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

    // Check whether destination was reached
    const found = gScore.has(end);

    // Reconstruct shortest path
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
