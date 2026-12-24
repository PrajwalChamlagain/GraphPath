
import AStar from "./astar.js";

/*
    GRID A* ALGORITHM

    Converts a 2D grid into a weighted graph.

    Movement:
    - Up
    - Down
    - Left
    - Right

    Movement cost = 1
    Heuristic = Manhattan Distance
*/

// Convert row and column into a unique ID
const getKey = (row, col) => `${row}-${col}`;

// Convert ID back into row and column
const getPosition = (key) => {
    const [row, col] = key.split("-").map(Number);

    return { row, col };
};

// Manhattan distance heuristic
function manhattanDistance(node, end) {

    const current = getPosition(node);
    const destination = getPosition(end);

    return (
        Math.abs(current.row - destination.row) +
        Math.abs(current.col - destination.col)
    );
}

function AStarGrid(grid, start, end) {

    // Validate input
    if (
        !grid?.length ||
        !grid[0]?.length ||
        !start ||
        !end
    ) {
        return {
            traversal: [],
            steps: [],
            previous: {},
            path: [],
            found: false,
            cost: Infinity,
        };
    }

    const rows = grid.length;
    const cols = grid[0].length;

    const isValid = ({ row, col }) =>
        Number.isInteger(row) &&
        Number.isInteger(col) &&
        row >= 0 &&
        row < rows &&
        col >= 0 &&
        col < cols;

    // Validate start and destination
    if (
        !isValid(start) ||
        !isValid(end) ||
        grid[start.row][start.col].isWall ||
        grid[end.row][end.col].isWall
    ) {
        return {
            traversal: [],
            steps: [],
            previous: {},
            path: [],
            found: false,
            cost: Infinity,
        };
    }

    // Convert grid into adjacency list
    const graph = {};

    const directions = [
        { row: -1, col: 0 }, // Up
        { row: 1, col: 0 },  // Down
        { row: 0, col: -1 }, // Left
        { row: 0, col: 1 },  // Right
    ];

    for (let row = 0; row < rows; row++) {

        for (let col = 0; col < cols; col++) {

            // Ignore walls
            if (grid[row][col].isWall) {
                continue;
            }

            const currentKey = getKey(row, col);

            graph[currentKey] = [];

            // Find valid neighbours
            for (const direction of directions) {

                const nextRow = row + direction.row;
                const nextCol = col + direction.col;

                // Check boundaries
                if (
                    nextRow < 0 ||
                    nextRow >= rows ||
                    nextCol < 0 ||
                    nextCol >= cols
                ) {
                    continue;
                }

                // Ignore wall neighbours
                if (grid[nextRow][nextCol].isWall) {
                    continue;
                }

                graph[currentKey].push({
                    node: getKey(nextRow, nextCol),
                    cost: 1,
                });
            }
        }
    }

    const startKey = getKey(start.row, start.col);
    const endKey = getKey(end.row, end.col);

    // Run generic A* algorithm
    const result = AStar(
        graph,
        startKey,
        endKey,
        manhattanDistance
    );

    // Convert traversal into coordinates
    const traversal = result.traversal.map(getPosition);

    // Convert animation steps into grid coordinates
    const steps = result.steps.map(step => ({

        current: getPosition(step.current),

        neighbors: step.neighbors.map(getPosition),

        visited: step.visited.map(getPosition),

        openSet: step.openSet.map(item => ({
            node: getPosition(item.node),
            priority: item.priority,
        })),

    }));

    // Convert previous-node map
    const previous = {};

    for (const [node, parent] of Object.entries(result.previous)) {

        previous[node] =
            parent === null ? null : getPosition(parent);
    }

    // Convert final path
    const path = result.path.map(getPosition);

    return {
        traversal,
        steps,
        previous,
        path,
        found: result.found,
        cost: result.cost,
    };
}

export default AStarGrid;
