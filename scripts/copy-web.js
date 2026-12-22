'use strict';

// Copia gli asset web (index.html) nella cartella www/ usata da Capacitor
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'index.html');
const dest = path.join(__dirname, '..', 'www', 'index.html');

fs.mkdirSync(path.join(__dirname, '..', 'www'), { recursive: true });
fs.copyFileSync(src, dest);
console.log('www/index.html copiato da index.html');
