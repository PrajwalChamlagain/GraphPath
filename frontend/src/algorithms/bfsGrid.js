
import Queue from "../datastructure/queue.js";

function gridBFS(grid, start, end) {

    const rows = grid.length;
    const cols = grid[0].length;

    const queue = new Queue(rows * cols);

    const visited = new Set();
    const previous = {};
    const steps = [];
    const traversal = [];


    const key = (row, col) => `${row}-${col}`;


    const startKey = key(start.row, start.col);
    const endKey = key(end.row, end.col);


    const positions = new Map();


    const getNeighbors = (row, col) => {
        return [
            { row: row - 1, col },    
            { row: row + 1, col },   
            { row, col: col - 1 },     
            { row, col: col + 1 },     
        ];
    };

    visited.add(startKey);
    positions.set(startKey, start);
    previous[startKey] = null;

    queue.enqueue(start);

    var found = false;

    while (!queue.isEmpty()) {

        const current = queue.dequeue();

        traversal.push(current);


        if (
            current.row === end.row &&
            current.col === end.col
        ) {
            found = true;

            steps.push({
                current,
                visited: [...visited].map(k => positions.get(k)),
            });

            break;
        }

        const neighbors = getNeighbors(
            current.row,
            current.col
        );

        for (const neighbor of neighbors) {

            const { row, col } = neighbor;

            if (
                row < 0 ||
                row >= rows ||
                col < 0 ||
                col >= cols
            ) {
                continue;
            }

            if (grid[row][col].isWall) {
                continue;
            }

            const neighborKey = key(row, col);

            if (visited.has(neighborKey)) {
                continue;
            }

            visited.add(neighborKey);

            positions.set(neighborKey, neighbor);

            // Remember where this cell came from
            previous[neighborKey] = current;

            // Add neighbour to queue
            queue.enqueue(neighbor);
        }

        // Save the current traversal state
        steps.push({
            current,
            neighbors,
            visited: [...visited].map(k => positions.get(k)),
        });
    }

    const path = [];

    if (found) {

        let current = end;

        while (current !== null) {

            path.unshift(current);

            const currentKey = key(
                current.row,
                current.col
            );

            current = previous[currentKey];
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

export default gridBFS;
