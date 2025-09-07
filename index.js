const convert = require('xml-js');
const fs = require('fs');

// OPTIONS
const SVG = 'input.svg';
const DATE = 'YYYY-MM-DD';
const DISPLAY_DATE = 'Thursday, January 1';
const PUZZLE_CONSTRUCTOR = 'AUTHOR';
const THEME = 'THEME';
const ID = '0';

const xml = fs.readFileSync(SVG, 'utf8');
const data = convert.xml2js(xml, {alwaysChildren: true });

const paths = [];
const shapes = [];
const vertices = {};
const colors = [];
function searchElements(elements) {
    for (const element of elements) {
        if (element.elements) {
            searchElements(element.elements);
        }
        if (element.name === 'path') {
            paths.push(element);
        }
    }
}
searchElements(data.elements);

for (let i = 0; i < paths.length; i++) {
    const path = paths[i];
    const shape = { color: '', vertices: [] };
    const fill = path.attributes.style.split(';').find((style) => style.includes('fill'))?.split(':')[1];
    if (colors.includes(fill)) {
        shape.color = colors.indexOf(fill).toString();
    }
    else {
        colors.push(fill);
        shape.color = colors.indexOf(fill).toString();
    }
    const definition = path.attributes.d.split(' ');
    let command = '';
    let currentPos = {x: 0, y: 0};
    for (const def of definition) {
        if (def === 'M' || def === 'm' || def === 'L' || def === 'l' || def === 'V' || def === 'v' || def === 'H' || def === 'h'|| def === 'Z' || def === 'z') {
            command = def;
            continue;
        }
        switch (command) {
            case 'L':
            case 'M':
                currentPos = {x: parseFloat(def.split(',')[0]), y: parseFloat(def.split(',')[1])};
                command = 'L';
                break;
            case 'l':
            case 'm':
                currentPos = {x: currentPos.x + parseFloat(def.split(',')[0]), y: currentPos.y + parseFloat(def.split(',')[1])};
                command = 'l';
                break;
            case 'V':
                currentPos = {x: currentPos.x, y: parseFloat(def)};
                command = 'V';
                break;
            case 'v':
                currentPos = {x: currentPos.x, y: currentPos.y + parseFloat(def)};
                command = 'v';
                break;
            case 'H':
                currentPos = {x: parseFloat(def), y: currentPos.y};
                command = 'H';
                break;
            case 'h':
                currentPos = {x: currentPos.x + parseFloat(def), y: currentPos.y};
                command = 'h';
                break;
            case "Z":
            case 'z':
                break;
        }

        if (!Math.round(currentPos.x) || !Math.round(currentPos.y)) {
            console.log('Error');
            console.log(path.attributes);
        }

        let exists = false;
        for (const index in vertices) {
            if (vertices[index].coordinates[0] === Math.round(currentPos.x) && vertices[index].coordinates[1] === Math.round(currentPos.y)) {
                vertices[index].shapes.push(i.toString());
                if (!shape.vertices.includes(parseInt(index))) shape.vertices.push(parseInt(index));
                exists = true;
            }
        }
        if (!exists) {
            let key = Object.keys(vertices).length;
            vertices[key.toString()] = {coordinates: [Math.round(currentPos.x), Math.round(currentPos.y)], shapes: [i.toString()]};
            shape.vertices.push(key);
        }
    }
    shapes.push(shape);
}

fs.writeFileSync('output.json', JSON.stringify({
    date: DATE,
    displayDate: DISPLAY_DATE,
    id: ID,
    puzzleConstructor: PUZZLE_CONSTRUCTOR,
    theme: THEME,
    palette: colors,
    shapes,
    vertices
}));