
// Example matrices
const matrix1 = [
  [1, 1, 0, 2, 2],
  [1, 1, 0, 2, 2],
  [0, 0, 0, 0, 0],
  [3, 3, 0, 4, 4],
  [3, 3, 0, 4, 4]];

  const matrix2 = [
  [1, 1, 0, 2, 2],
  [1, 1, 0, 2, 2],
  [0, 0, 0, 2, 2],
  [3, 3, 0, 2, 2],
  [3, 3, 0, 2, 2]];

  const matrix3 = [
  [1, 0, 2],
  [0, 0, 0],
  [3, 0, 4]];

  const matrix4 = [
  [1, 1],
  [1, 1],
  [0, 0],
  [3, 3],
  [3, 3]];

  const matrix5 = [
    [1,1,0,1,1,0,3],
    [1,1,0,0,0,0,3],
    [1,1,0,2,2,0,3],
    [0,0,0,0,0,0,0],
    [4,4,4,4,0,1,1],
    [4,4,4,4,0,1,1],
    [4,4,4,4,0,1,1]
  ]

    const matrix6 = [
    [1,1,0,1,0,4,4],
    [1,1,0,1,0,4,4],
    [1,1,0,1,0,4,4],
    [0,0,0,0,0,4,4],
    [2,2,2,2,0,4,4],
    [0,0,0,0,0,0,0],
    [3,3,3,3,3,3,3]
  ]

  let matrix = matrix5

// Elements in matrix correspond to colours
function getColor(num = 0){
  if (num == 0)
    return "rgb(0, 0, 0)"
  else if(num == 1)
    return "rgb(250, 6, 6)"
  else if(num == 2)
    return "rgb(34, 19, 243)"
  else if(num == 3)
    return "rgb(14, 240, 63)"
  else if(num == 4)
    return "rgb(252, 248, 4)"
}

// Global
var canvas;
var ctx;

// objID refers to which canvas is going to be modified
function getcanvas(objID)
{
  canvas = document.getElementById(objID);
  ctx = canvas.getContext("2d");
  ctx.save(); // use ctx.restore to revert to base
}

// a mondri is a unit that helps with ratios and sizes
function getRelativeSize()
{
  let mondri = [canvas.width / matrix[0].length, canvas.height / matrix.length];
  return mondri;
}

class Rectangle
{

    constructor(xpos = 0, ypos = 0, xsize = 0, ysize = 0, color = "rgb(0,0,0)"){
        let mondri = getRelativeSize()
        this.color = color;
        let relpos = [xpos * mondri[0], ypos * mondri[1]];
        let relsize = [xsize * mondri[0], ysize * mondri[1]];

        if (xpos > 0)
        {
          relpos[0] -= (mondri[0] / 2)
          relsize[0] += (mondri[0] / 2)
        }
        if (ypos > 0)
        {
          relpos[1] -= (mondri[1] / 2)
          relsize[1] += (mondri[1] / 2)
        }
        if ((xpos + xsize) <= matrix[0].length)
        {
          relsize[0] += (mondri[0] / 2)
        }
        if ((ypos + ysize) <= matrix.length)
        {
          relsize[1] += (mondri[1] / 2)
        }

        this.position = relpos;
        this.size = relsize;
    }

    draw(){
        //ctx.lineWidth = this.borderwidth;
        //ctx.strokeStyle = "rgb(0, 0, 0)";
        //ctx.strokeRect(this.position[0], this.position[1], this.size[0], this.size[1]);
        ctx.fillStyle = this.color;
        ctx.fillRect(this.position[0], this.position[1], this.size[0], this.size[1]);
    }
}

class Line
{
  constructor(xstart = 0, ystart = 0, xend = 0, yend = 0)
  {
    let mondri = getRelativeSize()
    this.borderwidth = canvas.width / 100;

    if (xend == 1)
    {
      xend = 0;
      this.dir = "vertical";
    }

    if (yend == 1)
    {
      yend = 0;
      this.dir = "horizontal";
    }
      

    this.start = [xstart * mondri[0], ystart * mondri[1]];

    if (this.dir == "vertical")
    {
      this.start[0] += (mondri[0] / 2)
      this.start[1] -= (mondri[1] / 2)
    }

    if (this.dir == "horizontal")
    {
      this.start[1] += (mondri[1] / 2)
      this.start[0] -= (mondri[0] / 2)
    }

    this.end = [this.start[0] + (xend * mondri[0]), this.start[1] + (yend * mondri[1])];

    if (this.dir == "horizontal" && xend+xstart >= matrix[0].length)
      this.end[0] += (mondri[0])

    if (this.dir == "vertical" && yend+ystart >= matrix.length)
      this.end[1] += (mondri[1])
  }

  draw(){
        ctx.lineWidth = this.borderwidth;
        ctx.strokeStyle = "rgb(0, 0, 0)";
        ctx.beginPath();
        ctx.moveTo(this.start[0], this.start[1]);
        ctx.lineTo(this.end[0], this.end[1]);
        ctx.stroke();
    }
}

function readRectangles(matrix = [[0,0], [0,0]])
{
  let rectangles = [];
  let constructedcol = [];
  let constructedrow = [];

  for (let row = 0; row < matrix.length; row++)
  {
    for (let column = 0; column < matrix[0].length; column++)
    {
      if (matrix[row][column] == 0)
      {
        continue;
      }
      else
      {
        let constructed = false;

        for (let i = 0; i < constructedcol.length && constructed == false; i++)
        {
          if ((column >= constructedcol[i][0] && column < constructedcol[i][1]) && (row >= constructedrow[i][0] && row < constructedrow[i][1]))
              {
                constructed = true;
              }
        }

        if (constructed)
        {
          continue;
        }


        let colornum = matrix[row][column];
        let xsize = 1;
        let ysize = 1;
        for (; column + xsize < matrix[0].length && matrix[row][column + xsize] != 0; xsize++ )
        {
          continue;
        }

        for (;row + ysize < matrix.length && matrix[row + ysize][column] != 0; ysize++ )
        {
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

function readLines(matrix = [[0,0], [0,0]])
{
  let lines = [];
  let constructedcol = [];
  let constructedrow = [];

  for (let row = 0; row < matrix.length; row++)
  {
    for (let column = 0; column < matrix[0].length; column++)
    {
      if (matrix[row][column] != 0)
      {
        continue;
      }
      else
      {
        let constructed = false;

        for (let i = 0; i < constructedcol.length && constructed == false; i++)
        {
          if ((column >= constructedcol[i][0] && column < constructedcol[i][1]) && (row >= constructedrow[i][0] && row < constructedrow[i][1]))
              {
                constructed = true;
              }
        }

        if (constructed)
        {
          continue;
        }

        let xsize = 1;
        let ysize = 1;
        for (; column + xsize < matrix[0].length && matrix[row][column + xsize] == 0; xsize++ )
        {
          continue;
        }

        for (;row + ysize < matrix.length && matrix[row + ysize][column] == 0; ysize++ )
        {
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

// Draws on the canvas based on the matrix given
// Currently uses example matrices
function draw(num, objID)
{
  getcanvas(objID);

  // matrix = given_matrix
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

  for (let i = 0; i < rectangles.length; i++)
    rectangles[i].draw();

  for (let i = 0; i < lines.length; i++)
    lines[i].draw();
}