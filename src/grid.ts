import type { Point } from "./common"

export type GridCellPositions = {
  index: number
  row: number
  col: number
  center: Point
  topLeft: Point
  bottomRight: Point
}

export type GridOptions = {
  rows: number
  cols: number
  xSpacing?: number
  ySpacing?: number
  width?: number
  height?: number
  offsetX?: number
  offsetY?: number
  yDirection?: "cartesian" | "up-is-negative"
  centered?: boolean
}

export function grid({
  rows,
  cols,
  xSpacing,
  ySpacing,
  width,
  height,
  offsetX = 0,
  offsetY = 0,
  yDirection = "cartesian",
  centered = true,
}: GridOptions): GridCellPositions[] {
  // Set default spacing if neither spacing nor dimensions are specified
  const effectiveXSpacing = xSpacing ?? 1
  const effectiveYSpacing = ySpacing ?? 1

  // Locate edges in grid units first so neighbors use the same coordinate.
  // An explicit zero dimension previously contributed no centering offset.
  const originCol = centered && width !== 0 ? cols / 2 : 0
  const originRow = centered && height !== 0 ? rows / 2 : 0

  const cellWidth = width ? width / cols : effectiveXSpacing
  const cellHeight = height ? height / rows : effectiveYSpacing

  const cells: GridCellPositions[] = []

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col

      const x = col - originCol
      const y = (yDirection === "cartesian" ? rows - 1 - row : row) - originRow

      cells.push({
        index,
        center: {
          x: offsetX + (x + 0.5) * cellWidth,
          y: offsetY + (y + 0.5) * cellHeight,
        },
        topLeft: {
          x: offsetX + x * cellWidth,
          y: offsetY + (y + 1) * cellHeight,
        },
        bottomRight: {
          x: offsetX + (x + 1) * cellWidth,
          y: offsetY + y * cellHeight,
        },
        row,
        col,
      })
    }
  }

  return cells
}
