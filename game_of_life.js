let canvas_size_x, canvas_size_y;
let cell_size;
let cols, rows;
let grid;


function make2DArray(col, row) {
  let arr = new Array(col);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = new Array(row);
  }
  print(arr);
  return arr;
}

function calculate_next_frame(frame, cols, rows) {
  //Any live cell with fewer than two live neighbours dies.
  //Any live cell with more than three live neighbours dies.
  //Any live cell with two or three live neighbours lives, unchanged, to the next generation.
  //Any dead cell with exactly three live neighbours will come to life.

  let next_frame = make2DArray(cols, rows)
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j< rows; j++) {
      current_cell = frame[i][j];
      let alive_neighbors = 0;
      let neighbors = [
        [i-1,j-1], [i, j-1], [i+1,j-1], [i-1,j], [i+1,j], [i-1,j+1], [i, j+1], [i+1,j+1]
      ];

      for (const [x, y] of neighbors) {
        let wrappedX = (x + cols) % cols;
        let wrappedY = (y + rows) % rows;  
        if (frame[wrappedX][wrappedY] === 1) {
          alive_neighbors++
        
        }
        
      }
      if (current_cell === 0) {
        if (alive_neighbors === 3) {
          next_frame[i][j] = 1;
        } else {
          next_frame[i][j] = 0;
        }

      } else if (current_cell === 1){
        if (alive_neighbors > 3 || alive_neighbors < 2) {
          next_frame[i][j] = 0;
        } else {
          next_frame[i][j] = 1;
        }

      }
    }
  }
  return next_frame

}

function placeGlider(grid, x, y) {
  // Ensure we don't go out of bounds
  if (x + 2 >= cols || y + 2 >= rows) return;

  // Glider pattern
  grid[x][y+1] = 1;
  grid[x+1][y+2] = 1;
  grid[x+2][y] = 1;
  grid[x+2][y+1] = 1;
  grid[x+2][y+2] = 1;
}





function setup() {
  cell_size = 200
  canvas_size_x = Math.round(windowWidth / cell_size) * cell_size;
  canvas_size_y = Math.round(windowHeight / cell_size) * cell_size;
  cols = canvas_size_x / cell_size;
  rows = canvas_size_y / cell_size;
  grid = make2DArray(cols, rows);
  frameRate(20)
  createCanvas(canvas_size_x, canvas_size_y);
  

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j] = Math.random() < 0.5 ? 0 : 1;
      // grid[i][j] = 0
    }
  }
  // placeGlider(grid, 1, 1);
}

function draw() {
  background('#1A3B6D'); // deep saturated navy blue
  noStroke(); // no grid lines

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let x = i * cell_size;
      let y = j * cell_size;

      if (grid[i][j] === 1) {
        // Glow for alive cells only
        // drawingContext.shadowBlur = 15;
        // drawingContext.shadowColor = '#3F7F2A';
        fill('#3F7F2A');
      } else {
        drawingContext.shadowBlur = 0; // no glow for dead cells
        fill('#1A3B6D');
      }

      square(x, y, cell_size);
    }
  }

  grid = calculate_next_frame(grid, cols, rows);
}
