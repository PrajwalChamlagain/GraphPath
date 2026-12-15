
function GridCell({ cell, onPointerDown, onPointerEnter }) {
  return (
    <div
      className={`grid-cell ${cell.isWall ? "wall" : ""}`}
      onPointerDown={(event) => onPointerDown(event, cell)}
      onPointerEnter={(event) => onPointerEnter(event, cell)}
    />
  );
}

export default GridCell;
