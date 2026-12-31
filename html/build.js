// Bouwt html/ftweb-whatsapp.js uit loader.js en de css/js van de WordPress-plugin.
// Gebruik: node html/build.js
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const version = read('../ftweb-whatsapp.php').match(/const VERSION = '([^']+)'/)[1];
const css = read('../assets/style.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
fs.writeFileSync(path.join(__dirname, 'ftweb-whatsapp.js'),
`/* FTWeb WhatsApp ${version} voor HTML-sites | FT Webdiensten, ftweb.nl */
(function () {
	'use strict';
	var VERSION = ${JSON.stringify(version)};
	var CSS = ${JSON.stringify(css)};

	function behaviour() {
${read('../assets/script.js')}	}

${read('loader.js')}})();
`);
