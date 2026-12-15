import Queue from "../datastructure/queue.js"


                /*
                    BFS IMPLEMETATION 
                        USING QUEUE     */

function BFS(graph, start) {
    const steps = [];
    const vertices = Object.keys(graph);
    const queue = new Queue(vertices.length);
    const visited = new Set([start]);
    const traversal = [];
    const previous = { [start]: null };

    queue.enqueue(start);

    while (!queue.isEmpty()) {
        const current = queue.dequeue();
        traversal.push(current);

        for (const neighbour of graph[current] ?? []) {
            if (!visited.has(neighbour)) {
                visited.add(neighbour);
                previous[neighbour] = current;
                queue.enqueue(neighbour);
            }
        }

        // Capture the state after processing this vertex for visualization.
        steps.push({
            current,
            neighbors: graph[current] ?? [],
            visited: [...visited],
            queue: queue.arr.slice(0, queue.size),
        });
    }

    return {
        traversal,
        steps,
        previous,
    };
}

export default BFS
/*
        TEST
const graph = {
    A: ["B", "C"],
    B: ["A", "D", "E"],
    C: ["A", "F"],
    D: ["B"],
    E: ["B"],
    F: ["C"]
};

const result = BFS(graph , "A");

console.log(result);
*/
