
function GridCell({ cell, onPointerDown, onPointerEnter }) {
  const className = [
    "grid-cell",
    cell.isWall && "wall",
    cell.isStart && "start",
    cell.isEnd && "end",
    cell.isVisited && "visited",
    cell.isCurrent && "current",
    cell.isPath && "path",
  ].filter(Boolean).join(" ");

  return (
    <div
      className={className}
      onPointerDown={(event) => onPointerDown(event, cell)}
      onPointerEnter={(event) => onPointerEnter(event, cell)}
    />
  );
}

export default GridCell;
