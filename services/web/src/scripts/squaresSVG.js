// Example matrices
const matrix1 = [
  [1, 1, 0, 2, 2],
  [1, 1, 0, 2, 2],
  [0, 0, 0, 0, 0],
  [3, 3, 0, 4, 4],
  [3, 3, 0, 4, 4]
];

const matrix2 = [
  [1, 1, 0, 2, 2],
  [1, 1, 0, 2, 2],
  [0, 0, 0, 2, 2],
  [3, 3, 0, 2, 2],
  [3, 3, 0, 2, 2]
];

const matrix3 = [
  [1, 0, 2],
  [0, 0, 0],
  [3, 0, 4]
];

const matrix4 = [
  [1, 1],
  [1, 1],
  [0, 0],
  [3, 3],
  [3, 3]
];

const matrix5 = [
  [1, 1, 0, 1, 1, 0, 3],
  [1, 1, 0, 0, 0, 0, 3],
  [1, 1, 0, 2, 2, 0, 3],
  [0, 0, 0, 0, 0, 0, 0],
  [4, 4, 4, 4, 0, 1, 1],
  [4, 4, 4, 4, 0, 1, 1],
  [4, 4, 4, 4, 0, 1, 1]
];

const matrix6 = [
  [1, 1, 0, 1, 0, 4, 4],
  [1, 1, 0, 1, 0, 4, 4],
  [1, 1, 0, 1, 0, 4, 4],
  [0, 0, 0, 0, 0, 4, 4],
  [2, 2, 2, 2, 0, 4, 4],
  [0, 0, 0, 0, 0, 0, 0],
  [3, 3, 3, 3, 3, 3, 3]
];

let matrix = matrix5;

// Elements in matrix correspond to colours
function getColor(num = 0) {
  if (num == 0)
    return "rgb(0, 0, 0)";
  else if (num == 1)
    return "rgb(250, 6, 6)";
  else if (num == 2)
    return "rgb(34, 19, 243)";
  else if (num == 3)
    return "rgb(14, 240, 63)";
  else if (num == 4)
    return "rgb(252, 248, 4)";
}

// Global SVG element reference and dimensions
const SVG_NS = "http://www.w3.org/2000/svg";
var svg;
var svgWidth;
var svgHeight;

// objID refers to which SVG element is going to be modified
function getSvg(objID) {
  svg = document.getElementById(objID);
  
  // Clear previous elements before redrawing
  svg.innerHTML = "";

  // Read width/height from attributes, viewBox, or bounding box
  svgWidth = parseFloat(svg.getAttribute("width")) || svg.viewBox?.baseVal?.width || svg.clientWidth;
  svgHeight = parseFloat(svg.getAttribute("height")) || svg.viewBox?.baseVal?.height || svg.clientHeight;
}

// A mondri is a unit that helps with ratios and sizes
function getRelativeSize() {
  let mondri = [svgWidth / matrix[0].length, svgHeight / matrix.length];
  return mondri;
}

class Rectangle {
  constructor(xpos = 0, ypos = 0, xsize = 0, ysize = 0, color = "rgb(0,0,0)") {
    let mondri = getRelativeSize();
    this.color = color;
    let relpos = [xpos * mondri[0], ypos * mondri[1]];
    let relsize = [xsize * mondri[0], ysize * mondri[1]];

    if (xpos > 0) {
      relpos[0] -= (mondri[0] / 2);
      relsize[0] += (mondri[0] / 2);
    }
    if (ypos > 0) {
      relpos[1] -= (mondri[1] / 2);
      relsize[1] += (mondri[1] / 2);
    }
    if ((xpos + xsize) <= matrix[0].length) {
      relsize[0] += (mondri[0] / 2);
    }
    if ((ypos + ysize) <= matrix.length) {
      relsize[1] += (mondri[1] / 2);
    }

    this.position = relpos;
    this.size = relsize;
  }

  draw() {
    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", this.position[0]);
    rect.setAttribute("y", this.position[1]);
    rect.setAttribute("width", this.size[0]);
    rect.setAttribute("height", this.size[1]);
    rect.setAttribute("fill", this.color);
    svg.appendChild(rect);
  }
}

class Line {
  constructor(xstart = 0, ystart = 0, xend = 0, yend = 0) {
    let mondri = getRelativeSize();
    this.borderwidth = svgWidth / 100;

    if (xend == 1) {
      xend = 0;
      this.dir = "vertical";
    }

    if (yend == 1) {
      yend = 0;
      this.dir = "horizontal";
    }

    this.start = [xstart * mondri[0], ystart * mondri[1]];

    if (this.dir == "vertical") {
      this.start[0] += (mondri[0] / 2);
      this.start[1] -= (mondri[1] / 2);
    }

    if (this.dir == "horizontal") {
      this.start[1] += (mondri[1] / 2);
      this.start[0] -= (mondri[0] / 2);
    }

    this.end = [this.start[0] + (xend * mondri[0]), this.start[1] + (yend * mondri[1])];

    if (this.dir == "horizontal" && xend + xstart >= matrix[0].length)
      this.end[0] += (mondri[0]);

    if (this.dir == "vertical" && yend + ystart >= matrix.length)
      this.end[1] += (mondri[1]);
  }

  draw() {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", this.start[0]);
    line.setAttribute("y1", this.start[1]);
    line.setAttribute("x2", this.end[0]);
    line.setAttribute("y2", this.end[1]);
    line.setAttribute("stroke", "rgb(0, 0, 0)");
    line.setAttribute("stroke-width", this.borderwidth);
    svg.appendChild(line);
  }
}

function readRectangles(matrix = [[0, 0], [0, 0]]) {
  let rectangles = [];
  let constructedcol = [];
  let constructedrow = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < matrix[0].length; column++) {
      if (matrix[row][column] == 0) {
        continue;
      } else {
        let constructed = false;

        for (let i = 0; i < constructedcol.length && constructed == false; i++) {
          if ((column >= constructedcol[i][0] && column < constructedcol[i][1]) && (row >= constructedrow[i][0] && row < constructedrow[i][1])) {
            constructed = true;
          }
        }

        if (constructed) {
          continue;
        }

        let colornum = matrix[row][column];
        let xsize = 1;
        let ysize = 1;
        for (; column + xsize < matrix[0].length && matrix[row][column + xsize] != 0; xsize++) {
          continue;
        }

        for (; row + ysize < matrix.length && matrix[row + ysize][column] != 0; ysize++) {
          continue;
        }

        rectangles.push(new Rectangle(column, row, xsize, ysize, getColor(colornum)));
        constructedrow.push([row, row + ysize]);
        constructedcol.push([column, column + xsize]);
      }
    }
  }

  return rectangles;
}

function readLines(matrix = [[0, 0], [0, 0]]) {
  let lines = [];
  let constructedcol = [];
  let constructedrow = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let column = 0; column < matrix[0].length; column++) {
      if (matrix[row][column] != 0) {
        continue;
      } else {
        let constructed = false;

        for (let i = 0; i < constructedcol.length && constructed == false; i++) {
          if ((column >= constructedcol[i][0] && column < constructedcol[i][1]) && (row >= constructedrow[i][0] && row < constructedrow[i][1])) {
            constructed = true;
          }
        }

        if (constructed) {
          continue;
        }

        let xsize = 1;
        let ysize = 1;
        for (; column + xsize < matrix[0].length && matrix[row][column + xsize] == 0; xsize++) {
          continue;
        }

        for (; row + ysize < matrix.length && matrix[row + ysize][column] == 0; ysize++) {
          continue;
        }

        lines.push(new Line(column, row, xsize, ysize));
        constructedrow.push([row, row + ysize]);
        constructedcol.push([column, column + xsize]);
      }
    }
  }

  return lines;
}

// Draws on the SVG based on the matrix given
function generate(num, objID) {
  getSvg(objID);

  if (parseInt(num) == 1)
    matrix = matrix1;
  else if (parseInt(num) == 2)
    matrix = matrix2;
  else if (parseInt(num) == 3)
    matrix = matrix3;
  else if (parseInt(num) == 4)
    matrix = matrix4;
  else if (parseInt(num) == 5)
    matrix = matrix5;
  else if (parseInt(num) == 6)
    matrix = matrix6;

  let rectangles = readRectangles(matrix);
  let lines = readLines(matrix);

  return [rectangles, lines]
}

function draw(rectangles, lines){
    for (let i = 0; i < rectangles.length; i++)
    rectangles[i].draw();

  for (let i = 0; i < lines.length; i++)
    lines[i].draw();
}
