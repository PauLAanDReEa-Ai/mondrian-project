
# Location:
## root/services/web/src/scripts

# Usage (with parameter examples):
1. Create SVG: \<svg id="mondrian-canvas" width="500" height="500"></svg>
2. Import Script: \<script src="./src/squaresSVG.js"></script>
3. Start <script> block
4. Run generate(): `let [rectangles, lines] = generate(5, 'mondrian-canvas')`
5. Run draw(): `draw(rectangles, lines)`

### generate():
- First parameter takes a number from 1-6, each is an example matrix (5 recommended).
- First parameter will be modified later to take a matrix directly.
- Second parameter takes id of the SVG it is working with.
- Returns a pair of arrays, \[0] is rectangles, \[1] is lines.
### draw():
- Takes an array of rectangle and line objects (defined in squaresSVG.js)
- Runs the object's function to render itself in the SVG, based on their saved attributes.

### Objects and their attributes:
+ Rectangle:
  + int array position (position\[0] is x \[1] is y)
  + int array size (size\[0] is x \[1] is y)
  + string color - "rgb(X,X,X)"
+ Line
  + int array start (start\[0] is x \[1] is y)
  + int array end (end\[0] is x \[1] is y)
  + int borderwidth

### Considerations:
- draw() automatically adapts the matrix to the proportions of the SVG
- Clientside, but makes a call to "http://www.w3.org/2000/svg", therefore requires connection to web
- Does not yet take matrices. To update, replace line 266-277 of code with matrix = num. (While doing so, change name of "num" to something more representative)
