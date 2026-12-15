
import { useState } from "react";
import GridCell from "./GridCell";
import "./Grid.css";

const ROWS = 12;
const COLS = 12;

const createInitialGrid = () => {
  return Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col) => ({
      row,
      col,
      isWall: false,
      isStart: false,
      isEnd: false,
      isVisited: false,
      isPath: false,
      distance: Infinity,
      previousNode: null,
    }))
  );
};

function Grid() {
  const [grid, setGrid] = useState(createInitialGrid);
  const [isPointerPressed, setIsPointerPressed] = useState(false);

  const toggleWall = (row, col) => {
    setGrid((previousGrid) =>
      previousGrid.map((gridRow, rowIndex) =>
        gridRow.map((cell, colIndex) => {
          if (rowIndex === row && colIndex === col) {
            return {
              ...cell,
              isWall: !cell.isWall,
            };
          }

          return cell;
        })
      )
    );
  };

  const handlePointerDown = (event, cell) => {
    event.preventDefault();

    setIsPointerPressed(true);
    toggleWall(cell.row, cell.col);
  };

  const handlePointerEnter = (event, cell) => {
    if (!isPointerPressed) return;

    toggleWall(cell.row, cell.col);
  };

  const handlePointerUp = () => {
    setIsPointerPressed(false);
  };

  return (
    <div
      className="grid-container"
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="pathfinding-grid">
        {grid.map((row, rowIndex) =>
          row.map((cell) => (
            <GridCell
              key={`${cell.row}-${cell.col}`}
              cell={cell}
              onPointerDown={handlePointerDown}
              onPointerEnter={handlePointerEnter}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Grid;
