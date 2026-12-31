// Bouwt html/ftweb-whatsapp.js uit loader.js en de css/js van de WordPress-plugin.
// Gebruik: node html/build.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const version = read('../ftweb-whatsapp.php').match(/const VERSION = '([^']+)'/)[1];
const css = read('../assets/style.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
const icon = read('../ftweb-whatsapp.php').match(/<svg class="ftwa__icon".*?<\/svg>/)[0];
const poppetjes = {};
for (const n of ['wolkje', 'noor', 'sem', 'bouwer', 'servicedesk']) poppetjes[n] = read(`../assets/poppetjes/${n}.svg`).trim();
fs.writeFileSync(path.join(__dirname, 'ftweb-whatsapp.js'),
`/* FTWeb WhatsApp ${version} voor HTML-sites | FT Webdiensten, ftweb.nl */
(function () {
	'use strict';
	var VERSION = ${JSON.stringify(version)};
	var CSS = ${JSON.stringify(css)};
	var ICON = ${JSON.stringify(icon)};
	var POPPETJES = ${JSON.stringify(poppetjes)};

	function behaviour() {
${read('../assets/script.js')}	}

${read('loader.js')}})();
`);
