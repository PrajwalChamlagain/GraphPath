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
export default function dfs(adj) {
  const visited = new Array(adj.length).fill(false);
  const res = [];
  DFSrec(adj, visited, 0, res);
  return res;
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
