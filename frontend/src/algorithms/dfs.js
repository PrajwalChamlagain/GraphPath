export function depthFirstTraversal(graph, start) {
  const stack = [start];
  const discovered = new Set([start]);
  const visited = new Set();
  const traversal = [];
  const steps = [];

  while (stack.length > 0) {
    const current = stack.pop();
    visited.add(current);
    traversal.push(current);

    const neighbors = graph[current] ?? [];
    for (let index = neighbors.length - 1; index >= 0; index -= 1) {
      const neighbor = neighbors[index];
      if (!discovered.has(neighbor)) {
        discovered.add(neighbor);
        stack.push(neighbor);
      }
    }

    steps.push({
      current,
      neighbors,
      visited: [...visited],
      stack: [...stack],
    });
  }

  return { traversal, steps };
}

export default function dfs(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const key = ({ row, col }) => `${row}-${col}`;
  const startKey = key(start);
  const endKey = key(end);
  const stack = [start];
  const discovered = new Set([startKey]);
  const previous = new Map([[startKey, null]]);
  const positions = new Map([[startKey, start]]);
  const visited = new Set();
  const traversal = [];
  const steps = [];
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let found = false;

  while (stack.length > 0) {
    const current = stack.pop();
    const currentKey = key(current);
    visited.add(currentKey);
    traversal.push(current);

    if (currentKey === endKey) {
      found = true;
      steps.push({
        current,
        visited: [...visited].map(position => positions.get(position)),
      });
      break;
    }

    for (let index = directions.length - 1; index >= 0; index -= 1) {
      const [rowOffset, colOffset] = directions[index];
      const neighbor = {
        row: current.row + rowOffset,
        col: current.col + colOffset,
      };

      if (
        neighbor.row < 0 ||
        neighbor.row >= rows ||
        neighbor.col < 0 ||
        neighbor.col >= cols ||
        grid[neighbor.row][neighbor.col].isWall
      ) {
        continue;
      }

      const neighborKey = key(neighbor);
      if (discovered.has(neighborKey)) continue;

      discovered.add(neighborKey);
      previous.set(neighborKey, current);
      positions.set(neighborKey, neighbor);
      stack.push(neighbor);
    }

    steps.push({
      current,
      visited: [...visited].map(position => positions.get(position)),
    });
  }

  const path = [];
  if (found) {
    let current = end;
    while (current !== null) {
      path.unshift(current);
      current = previous.get(key(current));
    }
  }

  return {
    traversal,
    steps,
    previous,
    path,
    found,
  };
}
