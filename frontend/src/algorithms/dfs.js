//recursively handles cases
function DFSrec(adj, visited, s, res) {
  visited[s] = true;
  res.push(s);
  for (let i of adj[s]) {
    if (!visited[i]) {
      DFSrec(adj, visited, i, res);
    }
  }
}
//function to be called for traversal
//dfs traversal of a graph
function dfs(adj) {
  const visited = new Array(adj.length).fill(false);
  const res = [];
  DFSrec(adj, visited, 0, res);
  return res;
}
//actual pathfinder
export default function dfs(grid, start, end) {
  const stack = [start];
  start.isVisited = true;

  const directions = [
    [-1, 0], //left
    [1, 0], //right
    [0, -1], //up
    [0, 1], //down
  ];

  while (stack.length > 0) {
    const current = stack[stack.length - 1]; // Peek (last element)
    stack.pop(); // Actually remove

    if (current === end) {
      // Reconstruct the path
      const path = [];
      let node = end;
      while (node.previousNode) {
        path.unshift(node); //works like push in stack
        node = node.previousNode;
      }
      return path;
    }
    let unvisitedNeighbor = null;
    for (const [dr, dc] of directions) {
      const [nr, nc] = [current.row + dr, current.col + dc]; //agent moving in the neighboring directions (directions to which current node is connected)
      if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length) {
        const neighbor = grid[nr][nc];
        if (!neighbor.isWall && !neighbor.isVisited) {
          neighbor.isVisited = true;
          neighbor.previousNode = current;
          unvisitedNeighbor = neighbor;
          break; // Pick first unvisited, go deep
        }
      }
    }

    if (unvisitedNeighbor) {
      stack.push(unvisitedNeighbor);
    } else if (current !== start) {
      // Dead end, backtrack (current already popped)
    }
  }
  return [];//no ptah found
}
// just some test case:

// import assert from "node:assert/strict";
// import test from "node:test";

// test("visits reachable vertices in depth-first order once", () => {
//   const graph = [
//     [1, 2],
//     [0, 3, 4],
//     [0, 5],
//     [1],
//     [1, 5],
//     [2, 4],
//     [7],
//     [6],
//   ];

//   assert.deepEqual(dfs(graph), [0, 1, 3, 4, 5, 2]);
// });
