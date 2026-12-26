
import { useState } from "react";
import GridCell from "./GridCell";
import "./Grid.css";

function Grid({
    grid,
    setGrid,
    mode,
    start,
    end,
    setStart,
    setEnd,
    isRunning = false,
}) {
  
  const [isPointerPressed, setIsPointerPressed] = useState(false);

    /* ADDING THE WALL */

  const toggleWall = (row, col) => {

    if (grid[row][col].isStart || grid[row][col].isEnd) return;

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

  
  /* UPDATE THE WALL */

const updateCell = (row, col, updates) => {

        setGrid(previousGrid =>
            previousGrid.map((gridRow, rowIndex) =>
                gridRow.map((cell, colIndex) => {

                    if (rowIndex === row && colIndex === col) {
                        return {
                            ...cell,
                            ...updates
                        };
                    }

                    return cell;
                })
            )
        );
    };

      /*START POINT */

 const selectStart = (row, col) => {

        if (end && end.row === row && end.col === col) return;

        if (grid[row][col].isWall) return;

        // Remove previous start marker
        if (start) {
            updateCell(start.row, start.col, {
                isStart: false
            });
        }
        updateCell(row, col, {
            isStart: true
        });

        setStart({ row, col });
    };


    /* END POINT */
    const selectEnd = (row, col) => {

        if (start && start.row === row && start.col === col) return;

        if (grid[row][col].isWall) return;

        if (end) {
            updateCell(end.row, end.col, {
                isEnd: false
            });
        }
        updateCell(row, col, {
            isEnd: true
        });

        setEnd({ row, col });
    };

        /* CONTROL OF THE GRID  */

const handlePointerDown = (event, cell) => {

    if (isRunning) return;

    event.preventDefault();

    // Keep the rest of your existing code...

    if (mode === "wall") {
        setIsPointerPressed(true);
        toggleWall(cell.row, cell.col);
    } 
    else if (mode === "start") {
        selectStart(cell.row, cell.col);
    } 
    else if (mode === "end") {
        selectEnd(cell.row, cell.col);
    }
};

  const handlePointerEnter = (event, cell) => {

    if (isRunning || !isPointerPressed || mode !== "wall") {
        return;
    }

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
        {grid.map((row, rowIndex) => row.map((cell) => (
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
