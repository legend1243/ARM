const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'assets', 'image');
const files = [];

function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(png|jpe?g|webp|gif)$/i.test(entry.name)) {
            files.push(path.relative(root, full).split(path.sep).join('/'));
        }
    }
}