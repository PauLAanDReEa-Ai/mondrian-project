
# Location:
## root/services/web/src/scripts

# Usage (with parameter examples):
1. Create SVG: \<svg id="mondrian-canvas" width="500" height="500"></svg>
2. Import Script: \<script src="./src/squaresSVG.js"></script>
3. Run draw(): \<script>draw(5, 'mondrian-canvas')</script>

### draw():
- First parameter takes a number from 1-6, each is an example matrix (5 recommended).
- First parameter will be modified later to take a matrix directly.
- Second parameter takes id of the SVG it is working with.

### Considerations:
- draw() automatically adapts the matrix to the proportions of the SVG
- Clientside, but makes a call to "http://www.w3.org/2000/svg", therefore requires connection to web
- Does not yet take matrices. To update, replace line 266-277 of code with matrix = num. (While doing so, change name of "num" to something more representative)
