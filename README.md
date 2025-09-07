# Vertex Puzzle Generator
Generates JSON puzzle data files from SVG files for the New York Times game Vertex. Vertex uses JSON to store data about a puzzle, including metadata, palette, shapes, and vertices.

## Notes on SVG files
* Paths should have 3 points (must all be triangles!!)
* Paths must only contain the commands `M, m, L, l, v, h, Z, z` (straight lines only)
* Puzzle should be scaled to the size of a display in pixels (e.g. 1920x1080)
* Path coordinates are rounded to integer values
* Shape color is determined by the fill color of the path
## Usage

Place your input svg file in the root directory and edit the constants in `index.js`.

```js
const SVG = 'input.svg';
const DATE = 'YYYY-MM-DD';
const DISPLAY_DATE = 'Thursday, January 1';
const PUZZLE_CONSTRUCTOR = 'AUTHOR';
const THEME = 'THEME';
const ID = '0';
```
Install packages with `npm install`, then run the program with `npm run build`.

The output will be at `output.json`.

## Puzzle JSON Format
The game uses JSON data in this format
```ts
interface Puzzle {
    date: string;
    displayDate: string;
    id: number;
    palette: string[];
    puzzleConstructor: string;
    shapes: Shape[];
    vertices: {
        [key: string]: Vertex;
    }
}
interface Shape {
    color: string;
    isPreDrawn?: boolean;
    vertices: [number, number, number];
}
interface Vertex {
    coordinates: [number, number];
    shapes: string[];
}
```