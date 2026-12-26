import Queue from "../datastructure/Queues/queue"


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
