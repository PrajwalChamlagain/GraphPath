import Queue from "../datastructure/queue.js";

/*
                    BFS IMPLEMETATION 
                        USING QUEUE     */

function BFS(graph , start)
{
    const steps = [];// To note down the each steps

    /*Inserting the capacity(length) to the constructor*/
    const queue = new Queue(
        Object.keys(graph).length
    )
function BFS(graph, start) {
  /*Inserting the capacity(length) to the constructor*/
  const queue = new Queue(Object.keys(graph).length);

  const visited = new Set(); // Needed to mark the visited vertex

  const traversal = [];

  queue.enqueue(start);
  visited.add(start);

  while (!queue.isEmpty()) {
    const current = queue.dequeue(); //POP OUT THE VALUE TO CHECK

    traversal.push(current);

        for(const neighbour of graph[current])
        {
            if(!visited.has(neighbour))
            {
                visited.add(neighbour);
                queue.enqueue(neighbour);
            }
        }
    }
        steps.push({
            current: current,
            neighbors: graph[current],
            visited: [...visited],
            queue: queue.arr.slice(0, queue.size)
        });
    for (const neighbour of graph[current]) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        queue.enqueue(neighbour);
      }
    }
  }

    return {
        traversal , steps
     } ;

  return traversal;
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
