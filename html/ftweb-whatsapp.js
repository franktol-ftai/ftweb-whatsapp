/* FTWeb WhatsApp 1.2.0 voor HTML-sites | FT Webdiensten, ftweb.nl */
(function () {
	'use strict';
	var VERSION = "1.2.0";
	var CSS = "a.ftwa { display: inline-flex; align-items: center; justify-content: center; gap: 10px; box-sizing: border-box; min-height: 56px; padding: 12px 22px 12px 18px; border: 0; border-radius: 999px; background: var(--ftwa-bg, #0f7f43); color: var(--ftwa-color, #fff); font-family: inherit; font-size: 16px; font-weight: 600; line-height: 1.2; text-decoration: none; transition: filter .2s, box-shadow .2s; } a.ftwa:hover, a.ftwa:focus, a.ftwa:visited { color: var(--ftwa-color, #fff); text-decoration: none; } a.ftwa:hover { filter: brightness(.92); } a.ftwa:focus-visible { outline: 3px solid var(--ftwa-bg, #0f7f43); outline-offset: 3px; } a.ftwa[hidden] { display: none !important; } .ftwa .ftwa__icon { display: block; flex: none; width: 28px; height: 28px; max-width: none; margin: 0; object-fit: contain; } .ftwa--round svg.ftwa__icon { width: calc(var(--ftwa-size, 56px) * .58); height: calc(var(--ftwa-size, 56px) * .58); } .ftwa .ftwa__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } a.ftwa--inline { position: relative; } a.ftwa--float { position: fixed; z-index: 9990; bottom: calc(var(--ftwa-y, 20px) + env(safe-area-inset-bottom, 0px)); max-width: calc(100vw - 2 * var(--ftwa-x, 20px)); box-shadow: 0 4px 16px rgba(0, 0, 0, .25); } a.ftwa--right { right: var(--ftwa-x, 20px); } a.ftwa--left { left: var(--ftwa-x, 20px); } a.ftwa--round { width: var(--ftwa-size, 56px); height: var(--ftwa-size, 56px); min-height: 0; padding: 0; } .ftwa .ftwa__badge { position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; border-radius: 10px; background: #d92d20; color: #fff; font-size: 12px; font-weight: 700; line-height: 20px; text-align: center; } .ftwa-chat { position: fixed; z-index: 9991; bottom: calc(var(--ftwa-y, 20px) + var(--ftwa-size, 56px) + 14px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; box-sizing: border-box; width: 360px; max-width: calc(100vw - 2 * var(--ftwa-x, 20px)); max-height: calc(100vh - var(--ftwa-y, 20px) - var(--ftwa-size, 56px) - 34px); overflow: hidden; border-radius: 14px; background: #f7f8f9; box-shadow: 0 10px 40px rgba(0, 0, 0, .25); color: #1f2a24; font-family: inherit; font-size: 16px; line-height: 1.45; text-align: left; animation: ftwa-in .2s ease-out; } .ftwa-chat:focus { outline: none; } .ftwa-chat[hidden], .ftwa-chat [hidden] { display: none !important; } .ftwa-chat *, .ftwa-chat *::before { box-sizing: border-box; } .ftwa-chat--right { right: var(--ftwa-x, 20px); } .ftwa-chat--left { left: var(--ftwa-x, 20px); } @keyframes ftwa-in { from { opacity: 0; transform: translateY(12px); } } .ftwa-chat__head { display: flex; flex: none; align-items: center; gap: 14px; padding: 14px 12px 14px 16px; background: var(--ftwa-bg, #0f7f43); color: var(--ftwa-color, #fff); } .ftwa-chat__avatar { position: relative; flex: none; width: 52px; height: 52px; border-radius: 50%; background: #fff; } .ftwa-chat__initials { display: block; height: 100%; border-radius: 50%; background: linear-gradient(135deg, #d9480f, #b0246b); color: #fff; font-size: 20px; font-weight: 700; line-height: 52px; text-align: center; } .ftwa-chat .ftwa-chat__photo { display: block; width: 100%; height: 100%; max-width: none; margin: 0; border-radius: 50%; object-fit: cover; } .ftwa-chat__dot { position: absolute; right: 1px; bottom: 1px; width: 14px; height: 14px; border: 2px solid var(--ftwa-bg, #0f7f43); border-radius: 50%; background: #4ade80; } .ftwa-chat__who { flex: 1; min-width: 0; } .ftwa-chat__name { font-size: 18px; font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; } .ftwa-chat__sub { font-size: 14px; line-height: 1.3; } .ftwa-chat__body { flex: 1 1 auto; min-height: 150px; padding: 18px 16px; overflow-y: auto; } .ftwa-chat__bubble { width: fit-content; max-width: 92%; padding: 10px 14px 6px; border-radius: 4px 12px 12px 12px; background: #e4f3e6; background: color-mix(in srgb, var(--ftwa-bg, #0f7f43) 13%, #fff); box-shadow: 0 1px 2px rgba(0, 0, 0, .12); } .ftwa-chat__text { white-space: pre-line; overflow-wrap: anywhere; } .ftwa-chat__time { margin-top: 2px; color: #56635c; font-size: 12px; text-align: right; } .ftwa-chat__form { display: flex; flex: none; align-items: flex-end; gap: 6px; margin: 0; padding: 10px 8px 10px 12px; background: #eceef0; } .ftwa-chat .ftwa-chat__input { flex: 1 !important; width: auto !important; min-width: 0 !important; height: 44px; min-height: 44px !important; margin: 0 !important; padding: 10px 16px !important; border: 1px solid transparent !important; border-radius: 22px !important; background: #fff !important; box-shadow: none !important; color: #1f2a24 !important; font: inherit !important; font-size: 16px !important; line-height: 22px !important; resize: none !important; overflow-y: auto; } .ftwa-chat .ftwa-chat__input::placeholder { color: #66726c; opacity: 1; } .ftwa-chat .ftwa-chat__input:focus { outline: 2px solid var(--ftwa-bg, #0f7f43) !important; outline-offset: 0; } .ftwa-chat .ftwa-chat__close, .ftwa-chat .ftwa-chat__send { display: flex !important; flex: none !important; align-items: center; justify-content: center; width: 44px !important; min-width: 0 !important; height: 44px !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 50% !important; background: transparent !important; box-shadow: none !important; cursor: pointer; } .ftwa-chat .ftwa-chat__close { align-self: flex-start; color: inherit !important; } .ftwa-chat .ftwa-chat__send { color: var(--ftwa-bg, #0f7f43) !important; } .ftwa-chat .ftwa-chat__close svg, .ftwa-chat .ftwa-chat__send svg { display: block; width: 26px; height: 26px; } .ftwa-chat .ftwa-chat__close:hover, .ftwa-chat .ftwa-chat__send:hover { opacity: .75; } .ftwa-chat .ftwa-chat__close:focus-visible, .ftwa-chat .ftwa-chat__send:focus-visible { outline: 2px solid currentColor !important; outline-offset: -4px; } @media (max-width: 767px) { a.ftwa--float { bottom: calc(var(--ftwa-y-m, 16px) + env(safe-area-inset-bottom, 0px)); } .ftwa-chat { bottom: calc(var(--ftwa-y-m, 16px) + var(--ftwa-size, 56px) + 12px + env(safe-area-inset-bottom, 0px)); max-height: calc(100vh - var(--ftwa-y-m, 16px) - var(--ftwa-size, 56px) - 28px); max-height: calc(100dvh - var(--ftwa-y-m, 16px) - var(--ftwa-size, 56px) - 28px); } a.ftwa--only-desktop { display: none; } a.ftwa--mobile-icon { width: var(--ftwa-size, 56px); height: var(--ftwa-size, 56px); min-height: 0; padding: 0; } .ftwa--mobile-icon svg.ftwa__icon { width: calc(var(--ftwa-size, 56px) * .58); height: calc(var(--ftwa-size, 56px) * .58); } .ftwa--mobile-icon .ftwa__label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } } @media (min-width: 768px) { a.ftwa--only-mobile { display: none; } } @media (max-height: 520px) { .ftwa-chat__body { min-height: 0; padding-top: 10px; padding-bottom: 10px; } .ftwa-chat__head { padding-top: 6px; padding-bottom: 6px; } } @media (prefers-reduced-motion: reduce) { a.ftwa { transition: none; } .ftwa-chat { animation: none; } } @media print { a.ftwa--float, .ftwa-chat { display: none; } }";
	var ICON = "<svg class=\"ftwa__icon\" viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M12 2.5c5.8 0 10 3.7 10 8.6s-4.2 8.6-10 8.6c-1 0-2-.1-2.9-.35L4.3 21.8c-.5.25-1-.2-.85-.7l1-3.5C2.9 16 2 13.7 2 11.1c0-4.9 4.2-8.6 10-8.6Z\"/><g fill=\"var(--ftwa-bg)\"><ellipse cx=\"8.7\" cy=\"9.3\" rx=\"1.25\" ry=\"1.65\"/><ellipse cx=\"15.3\" cy=\"9.3\" rx=\"1.25\" ry=\"1.65\"/></g><path fill=\"none\" stroke=\"var(--ftwa-bg)\" stroke-width=\"1.8\" stroke-linecap=\"round\" d=\"M7.8 13.2c1 1.7 2.5 2.5 4.2 2.5s3.2-.8 4.2-2.5\"/></svg>";
	var POPPETJES = {"wolkje":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><rect width=\"64\" height=\"64\" fill=\"#d5f5df\"/><path fill=\"#0f7f43\" d=\"M32 12c14 0 24 8 24 19.5S46 51 32 51c-2.5 0-5-.3-7-.9l-10 5.4c-1.2.6-2.3-.4-2-1.6l2.2-8.3C10.5 42 8 37 8 31.5 8 20 18 12 32 12Z\"/><g fill=\"#fff\"><ellipse cx=\"24\" cy=\"28\" rx=\"3.3\" ry=\"4.3\"/><ellipse cx=\"40\" cy=\"28\" rx=\"3.3\" ry=\"4.3\"/></g><path fill=\"none\" stroke=\"#fff\" stroke-width=\"3.6\" stroke-linecap=\"round\" d=\"M22.5 37.5c5 6 14 6 19 0\"/><g fill=\"#ff9d8a\"><circle cx=\"17\" cy=\"35.5\" r=\"2.8\"/><circle cx=\"47\" cy=\"35.5\" r=\"2.8\"/></g></svg>","noor":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><rect width=\"64\" height=\"64\" fill=\"#ffd9c7\"/><path fill=\"#e4572e\" d=\"M10 66c0-13 9-19 17-20 2 4 8 4 10 0 8 1 17 7 17 20Z\"/><circle cx=\"32\" cy=\"11\" r=\"6.5\" fill=\"#4a2c2a\"/><path fill=\"#4a2c2a\" d=\"M18 34c-2-14 5-20 14-20s16 6 14 20c-1 2-3 2-3 0V28H21v6c0 2-2 2-3 0Z\"/><path fill=\"#f2b993\" d=\"M27 40h10v9c0 3-10 3-10 0Z\"/><path fill=\"#00000022\" d=\"M27 43c3 2.5 7 2.5 10 0v3c-3 2-7 2-10 0Z\"/><ellipse cx=\"32\" cy=\"31\" rx=\"11.5\" ry=\"13\" fill=\"#f2b993\"/><g fill=\"#2b2320\"><circle cx=\"27.5\" cy=\"31\" r=\"1.5\"/><circle cx=\"36.5\" cy=\"31\" r=\"1.5\"/></g><path fill=\"#4a2c2a\" d=\"M20 29c0-9 5-13 12-13s12 4 12 13c-5-1-9-4-11-7-2 4-8 6-13 7Z\"/><path d=\"M27.5 36.8c1.8 3 7.2 3 9 0\" fill=\"none\" stroke=\"#2b2320\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg>","sem":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><rect width=\"64\" height=\"64\" fill=\"#cfe8ff\"/><path fill=\"#1f3a5f\" d=\"M10 66c0-13 9-19 17-20 2 4 8 4 10 0 8 1 17 7 17 20Z\"/><path fill=\"#c98a5e\" d=\"M27 40h10v9c0 3-10 3-10 0Z\"/><path fill=\"#00000022\" d=\"M27 43c3 2.5 7 2.5 10 0v3c-3 2-7 2-10 0Z\"/><ellipse cx=\"32\" cy=\"31\" rx=\"11.5\" ry=\"13\" fill=\"#c98a5e\"/><path fill=\"#2b1d17\" d=\"M20.5 31c0 9 4 15 11.5 15s11.5-6 11.5-15c-1.5 3-3 4-5 4h-13c-2 0-3.5-1-5-4Z\"/><g fill=\"#2b2320\"><circle cx=\"27.5\" cy=\"31\" r=\"1.5\"/><circle cx=\"36.5\" cy=\"31\" r=\"1.5\"/></g><g fill=\"#2b1d17\"><circle cx=\"22\" cy=\"22\" r=\"5\"/><circle cx=\"27\" cy=\"17.5\" r=\"5.5\"/><circle cx=\"34\" cy=\"16.5\" r=\"5.5\"/><circle cx=\"40.5\" cy=\"19.5\" r=\"5\"/><circle cx=\"43\" cy=\"24\" r=\"3.5\"/></g><path d=\"M28 38c1.5 2.2 6.5 2.2 8 0Z\" fill=\"#fff\"/></svg>","bouwer":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><rect width=\"64\" height=\"64\" fill=\"#fff0b8\"/><path fill=\"#f28c28\" d=\"M10 66c0-13 9-19 17-20 2 4 8 4 10 0 8 1 17 7 17 20Z\"/><path fill=\"#fff3\" d=\"M20 50l4-3 3 19h-5ZM44 50l-4-3-3 19h5Z\"/><path fill=\"#eeb48c\" d=\"M27 40h10v9c0 3-10 3-10 0Z\"/><path fill=\"#00000022\" d=\"M27 43c3 2.5 7 2.5 10 0v3c-3 2-7 2-10 0Z\"/><ellipse cx=\"32\" cy=\"31\" rx=\"11.5\" ry=\"13\" fill=\"#eeb48c\"/><g fill=\"#2b2320\"><circle cx=\"27.5\" cy=\"31\" r=\"1.5\"/><circle cx=\"36.5\" cy=\"31\" r=\"1.5\"/></g><path d=\"M27.5 36.8c1.8 3 7.2 3 9 0\" fill=\"none\" stroke=\"#2b2320\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path fill=\"#f7b801\" d=\"M17 26c0-10 6-16 15-16s15 6 15 16Z\"/><rect x=\"13.5\" y=\"24\" width=\"37\" height=\"4.2\" rx=\"2.1\" fill=\"#e09f00\"/><rect x=\"29\" y=\"8.5\" width=\"6\" height=\"14\" rx=\"2.5\" fill=\"#ffd44d\"/></svg>","servicedesk":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"64\" height=\"64\"><rect width=\"64\" height=\"64\" fill=\"#dcd6ff\"/><path fill=\"#5b4bdb\" d=\"M10 66c0-13 9-19 17-20 2 4 8 4 10 0 8 1 17 7 17 20Z\"/><path fill=\"#b5542b\" d=\"M18 38c-3-16 3-25 14-25s17 9 14 25c-1 6-5 6-5 0H23c0 6-4 6-5 0Z\"/><path fill=\"#f6cda9\" d=\"M27 40h10v9c0 3-10 3-10 0Z\"/><path fill=\"#00000022\" d=\"M27 43c3 2.5 7 2.5 10 0v3c-3 2-7 2-10 0Z\"/><ellipse cx=\"32\" cy=\"31\" rx=\"11.5\" ry=\"13\" fill=\"#f6cda9\"/><path fill=\"#b5542b\" d=\"M20 28c0-8 5-12 12-12s12 4 12 12c-7 0-14-2-17-6-1 3-4 5-7 6Z\"/><g fill=\"#2b2320\"><circle cx=\"27.5\" cy=\"31\" r=\"1.5\"/><circle cx=\"36.5\" cy=\"31\" r=\"1.5\"/></g><g fill=\"none\" stroke=\"#2b2320\" stroke-width=\"1.5\"><circle cx=\"27.5\" cy=\"31\" r=\"4\"/><circle cx=\"36.5\" cy=\"31\" r=\"4\"/><path d=\"M31.5 31h1\"/></g><path d=\"M28.5 38c1.5 2 5.5 2 7 0\" fill=\"none\" stroke=\"#2b2320\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M18 30C18 6 46 6 46 30\" fill=\"none\" stroke=\"#1f2333\" stroke-width=\"2.8\"/><rect x=\"15.5\" y=\"28\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"#1f2333\"/><rect x=\"43.5\" y=\"28\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"#1f2333\"/><path d=\"M46 37c0 5-4 6-8 6\" fill=\"none\" stroke=\"#1f2333\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>"};

	function behaviour() {
/* FTWeb WhatsApp: openingstijden, chatvenster en klikmeting */
(function () {
	'use strict';

	function isOpen(hours, tz) {
		var now = new Date(), day, time;
		try {
			var parts = {};
			new Intl.DateTimeFormat('en-GB', {
				timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
			}).formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
			day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.weekday) + 1;
			time = parts.hour + ':' + parts.minute;
		} catch (e) {
			day = now.getDay() || 7;
			time = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
		}
		var h = hours[day];
		return !!h && time >= h.from && time < h.to;
	}

	function update(el) {
		var hours;
		try { hours = JSON.parse(el.getAttribute('data-ftwa-hours')) || {}; } catch (e) { return; }
		var open = isOpen(hours, el.getAttribute('data-ftwa-tz'));
		var closedText = el.getAttribute('data-ftwa-closed');
		el.ftwaIsOpen = open;
		if (el.ftwaChat) { el.ftwaChat.refresh(); }
		if (closedText === null) {
			el.hidden = !open;
			if (!open && el.ftwaChat) { el.ftwaChat.close(); }
			return;
		}
		var label = el.querySelector('span');
		if (!el.ftwaLabel) { el.ftwaLabel = label.textContent; }
		label.textContent = open || !closedText ? el.ftwaLabel : closedText;
	}

	// Meet alleen als de site zelf al Google Analytics of Tag Manager heeft geladen.
	function track(name, place) {
		if (typeof window.gtag === 'function') {
			window.gtag('event', name, { plaats: place });
		} else if (Array.isArray(window.dataLayer)) {
			window.dataLayer.push({ event: name, plaats: place });
		}
	}

	function seen(set) {
		try {
			if (set) { sessionStorage.setItem('ftwa_gezien', '1'); }
			return sessionStorage.getItem('ftwa_gezien') === '1';
		} catch (e) { return false; }
	}

	function make(tag, className, parent, text) {
		var el = document.createElement(tag);
		el.className = className;
		if (text) { el.textContent = text; }
		if (parent) { parent.appendChild(el); }
		return el;
	}

	function svg(d, parent) {
		var ns = 'http://www.w3.org/2000/svg', el = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
		el.setAttribute('viewBox', '0 0 24 24');
		el.setAttribute('aria-hidden', 'true');
		path.setAttribute('fill', 'currentColor');
		path.setAttribute('d', d);
		el.appendChild(path);
		parent.appendChild(el);
	}

	/** "Hugo de Makelaar" wordt HM. */
	function initials(name) {
		var words = name.split(/\s+/).map(function (w) { return w.replace(/^[^A-Za-z0-9\u00C0-\u024F]+/, ''); }).filter(Boolean);
		if (!words.length) { return ''; }
		return (words[0].charAt(0) + (words.length > 1 ? words[words.length - 1].charAt(0) : '')).toUpperCase();
	}

	function greeting() {
		var h = new Date().getHours();
		return h < 6 ? 'Hallo' : h < 12 ? 'Goedemorgen' : h < 18 ? 'Goedemiddag' : 'Goedenavond';
	}

	/** Chatvenster bij de zwevende knop. Zonder JavaScript blijft de knop een gewone WhatsApp-link. */
	function chat(btn) {
		var c;
		try { c = JSON.parse(btn.getAttribute('data-ftwa-chat')); } catch (e) { return; }
		if (!c || btn.ftwaChat) { return; }

		var win = make('div', 'ftwa-chat ftwa-chat--' + (btn.classList.contains('ftwa--left') ? 'left' : 'right'));
		win.hidden = true;
		win.id = 'ftwa-chat';
		win.tabIndex = -1;
		win.style.cssText = btn.style.cssText;
		win.setAttribute('role', 'dialog');
		win.setAttribute('aria-label', 'WhatsApp-chat met ' + c.name);

		var head = make('div', 'ftwa-chat__head', win);
		var avatar = make('div', 'ftwa-chat__avatar', head);
		if (c.photo) {
			var img = make('img', 'ftwa-chat__photo', avatar);
			img.src = c.photo;
			img.alt = '';
		} else {
			make('span', 'ftwa-chat__initials', avatar, initials(c.name)).setAttribute('aria-hidden', 'true');
		}
		var dot = make('span', 'ftwa-chat__dot', avatar);
		var who = make('div', 'ftwa-chat__who', head);
		make('div', 'ftwa-chat__name', who, c.name);
		var sub = make('div', 'ftwa-chat__sub', who);
		var close = make('button', 'ftwa-chat__close', head);
		close.type = 'button';
		close.setAttribute('aria-label', 'Chat sluiten');
		svg('M18.7 6.7 17.3 5.3 12 10.6 6.7 5.3 5.3 6.7l5.3 5.3-5.3 5.3 1.4 1.4 5.3-5.3 5.3 5.3 1.4-1.4-5.3-5.3Z', close);

		var body = make('div', 'ftwa-chat__body', win);
		var bubble = make('div', 'ftwa-chat__bubble', body);
		var text = make('div', 'ftwa-chat__text', bubble);
		var time = make('div', 'ftwa-chat__time', bubble);

		var form = make('form', 'ftwa-chat__form', win);
		var input = make('textarea', 'ftwa-chat__input', form);
		input.rows = 1;
		input.placeholder = c.placeholder;
		input.setAttribute('aria-label', c.placeholder || 'Typ een bericht');
		var send = make('button', 'ftwa-chat__send', form);
		send.type = 'submit';
		send.setAttribute('aria-label', 'Verder in WhatsApp');
		svg('M3 20.5v-6.7L13 12 3 10.2V3.5L22 12Z', send);

		btn.parentNode.insertBefore(win, btn.nextSibling);
		btn.setAttribute('role', 'button');
		btn.setAttribute('aria-expanded', 'false');
		btn.setAttribute('aria-controls', win.id);
		var hint = btn.querySelector('.ftwa__sr:last-of-type');
		if (hint) { hint.textContent = ' (opent chatvenster)'; }

		var badge = null;
		if (c.badge && !seen()) {
			badge = make('span', 'ftwa__badge', btn, '1');
			badge.setAttribute('aria-hidden', 'true');
		}

		function open() {
			var now = new Date();
			text.textContent = c.greet.replace(/\{groet\}/g, greeting());
			time.textContent = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
			win.hidden = false;
			btn.setAttribute('aria-expanded', 'true');
			if (badge) { badge.remove(); badge = null; }
			seen(true);
			// Op een telefoon niet meteen het toetsenbord openen.
			(window.matchMedia('(hover: hover)').matches ? input : win).focus({ preventScroll: true });
			track('whatsapp_open', 'zwevend');
		}
		function shut(back) {
			if (win.hidden) { return; }
			win.hidden = true;
			btn.setAttribute('aria-expanded', 'false');
			if (back) { btn.focus({ preventScroll: true }); }
		}
		function toggle(e) {
			e.preventDefault();
			if (win.hidden) { open(); } else { shut(); }
		}

		btn.addEventListener('click', toggle);
		btn.addEventListener('keydown', function (e) { if (e.key === ' ') { toggle(e); } });
		close.addEventListener('click', function () { shut(true); });
		win.addEventListener('keydown', function (e) { if (e.key === 'Escape') { shut(true); } });
		input.addEventListener('input', function () {
			input.style.setProperty('height', 'auto', 'important');
			input.style.setProperty('height', Math.min(input.scrollHeight, 110) + 'px', 'important');
		});
		input.addEventListener('keydown', function (e) {
			if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send.click(); }
		});
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			e.stopPropagation();
			var msg = input.value.trim(), a = document.createElement('a');
			a.href = msg ? btn.href.split('?')[0] + '?text=' + encodeURIComponent(msg) : btn.href;
			a.target = '_blank';
			a.rel = 'noopener';
			a.click();
			track('whatsapp_klik', 'chatvenster');
			input.value = '';
			input.style.removeProperty('height');
			shut();
		});

		btn.ftwaChat = {
			close: shut,
			refresh: function () {
				var isClosed = btn.ftwaIsOpen === false;
				sub.textContent = isClosed ? btn.getAttribute('data-ftwa-closed') || 'Nu gesloten' : c.sub;
				dot.hidden = isClosed;
			}
		};
		btn.ftwaChat.refresh();
	}

	function run() {
		document.querySelectorAll('[data-ftwa-hours]').forEach(update);
	}
	function start() {
		document.querySelectorAll('[data-ftwa-chat]').forEach(chat);
		run();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', start);
	} else {
		start();
	}
	setInterval(run, 60000);

	document.addEventListener('click', function (e) {
		var a = e.target.closest ? e.target.closest('a.ftwa') : null;
		if (!a || a.ftwaChat) { return; }
		track('whatsapp_klik', a.classList.contains('ftwa--float') ? 'zwevend' : 'pagina');
	});
})();
	}

	var script = document.currentScript || document.querySelector('script[src*="ftweb-whatsapp.js"]');
	if (!script || window.ftwebWhatsApp) { return; }
	window.ftwebWhatsApp = VERSION;

	var DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];

	function warn(text) { if (window.console) { console.warn('FTWeb WhatsApp: ' + text); } }
	function opt(name, fallback) {
		var v = script.getAttribute('data-' + name);
		return v === null ? fallback : v.trim();
	}
	function pick(name, allowed) {
		var v = opt(name, allowed[0]).toLowerCase();
		if (allowed.indexOf(v) > -1) { return v; }
		warn('data-' + name + ' moet een van deze zijn: ' + allowed.join(', ') + '.');
		return allowed[0];
	}
	function px(name, fallback) {
		var v = parseInt(opt(name, ''), 10);
		return (isNaN(v) ? fallback : Math.max(0, Math.min(400, v))) + 'px';
	}

	/** 06..., +31 (0)6... en 0031 6... worden 316... */
	function phone(raw) {
		raw = String(raw).trim();
		var d = raw.replace(/\D+/g, '');
		if (raw.charAt(0) !== '+') {
			if (d.indexOf('00') === 0) { d = d.slice(2); } else if (d.charAt(0) === '0') { d = '31' + d.slice(1); }
		}
		if (d.indexOf('310') === 0) { d = '31' + d.slice(3); }
		return /^[1-9]\d{7,14}$/.test(d) ? d : '';
	}

	/** "ma-vr 09:00-17:00, za 10:00-14:00" naar { 1: { from, to }, ... }. Geeft null bij een fout. */
	function parseHours(text) {
		var out = {}, parts = text.toLowerCase().split(',');
		for (var i = 0; i < parts.length; i++) {
			var m = parts[i].trim().match(/^(ma|di|wo|do|vr|za|zo)(?:\s*-\s*(ma|di|wo|do|vr|za|zo))?\s+((?:[01]\d|2[0-3]):[0-5]\d)\s*-\s*((?:[01]\d|2[0-3]):[0-5]\d)$/);
			if (!m || m[3] >= m[4]) { return null; }
			var a = DAYS.indexOf(m[1]), b = m[2] ? DAYS.indexOf(m[2]) : a;
			if (b < a) { return null; }
			for (; a <= b; a++) { out[a + 1] = { from: m[3], to: m[4] }; }
		}
		return out;
	}

	function href(number, message) {
		message = message.replace(/\\n/g, '\n').replace(/\{pagina\}|\{url\}/g, function (key) {
			return key === '{url}' ? location.origin + location.pathname : document.title;
		}).trim();
		return 'https://wa.me/' + number + (message ? '?text=' + encodeURIComponent(message) : '');
	}

	function span(className, text) {
		var el = document.createElement('span');
		el.className = className;
		el.textContent = text;
		return el;
	}

	function icon() {
		var el, src = opt('icoon', '');
		if (src) {
			el = document.createElement('img');
			el.src = src;
			el.alt = '';
			el.width = el.height = 28;
		} else {
			var box = document.createElement('div');
			box.innerHTML = ICON;
			return box.firstChild;
		}
		el.setAttribute('class', 'ftwa__icon');
		return el;
	}

	function fill(a, number, message, label, labelClass) {
		a.href = href(number, message);
		a.target = '_blank';
		a.rel = 'noopener nofollow';
		a.style.setProperty('--ftwa-bg', opt('kleur', '#0f7f43'));
		a.style.setProperty('--ftwa-color', opt('tekstkleur', '#ffffff'));
		a.textContent = '';
		a.appendChild(icon());
		a.appendChild(span(labelClass, label));
		a.appendChild(span('ftwa__sr', ' (opent WhatsApp)'));
	}

	function mount() {
		var number = phone(opt('nummer', ''));
		var message = opt('bericht', 'Hallo, ik heb een vraag via jullie website.');
		var label = opt('tekst', 'App ons') || 'WhatsApp';

		var style = document.createElement('style');
		style.textContent = CSS;
		document.head.insertBefore(style, document.head.firstChild);

		if (!number) { warn('data-nummer ontbreekt of klopt niet.'); }

		// Losse knoppen: <a data-ftweb-whatsapp href="...">Tekst</a>
		document.querySelectorAll('a[data-ftweb-whatsapp]').forEach(function (a) {
			var own = a.getAttribute('data-nummer'), nr = own ? phone(own) : number;
			if (!nr) { warn('een losse knop heeft geen geldig nummer.'); return; }
			var msg = a.getAttribute('data-bericht');
			a.classList.add('ftwa', 'ftwa--inline', 'ftwa--pill');
			fill(a, nr, msg === null ? message : msg, a.textContent.trim() || label, 'ftwa__label');
		});

		if (number && pick('zwevend', ['ja', 'nee']) === 'ja') {
			var round = pick('vorm', ['rond', 'tekst']) === 'rond';
			var device = pick('apparaat', ['alle', 'mobiel', 'desktop']);
			var a = document.createElement('a');
			a.className = 'ftwa ftwa--float ftwa--' + (pick('kant', ['rechts', 'links']) === 'links' ? 'left' : 'right') + (round ? ' ftwa--round' : ' ftwa--pill');
			if (device !== 'alle') { a.classList.add(device === 'mobiel' ? 'ftwa--only-mobile' : 'ftwa--only-desktop'); }
			if (!round && pick('mobiel-icoon', ['ja', 'nee']) === 'ja') { a.classList.add('ftwa--mobile-icon'); }
			a.style.setProperty('--ftwa-size', Math.max(44, Math.min(80, parseInt(px('grootte', 56), 10))) + 'px');
			a.style.setProperty('--ftwa-x', px('zijkant', 20));
			a.style.setProperty('--ftwa-y', px('onderkant', 20));
			a.style.setProperty('--ftwa-y-m', px('onderkant-mobiel', 16));
			fill(a, number, message, label, round ? 'ftwa__sr' : 'ftwa__label');

			if (pick('venster', ['ja', 'nee']) === 'ja') {
				var poppetje = pick('poppetje', ['wolkje', 'noor', 'sem', 'bouwer', 'servicedesk', 'initialen']);
				a.setAttribute('data-ftwa-chat', JSON.stringify({
					name: opt('naam', '') || 'Stel je vraag',
					sub: opt('status', 'online'),
					photo: opt('foto', '') || (poppetje === 'initialen' ? '' : 'data:image/svg+xml,' + encodeURIComponent(POPPETJES[poppetje])),
					greet: (opt('welkom', '') || '{groet}, waarmee kunnen we je helpen? Stel je vraag gerust via WhatsApp.').replace(/\\n/g, '\n'),
					placeholder: opt('invoer', 'Typ een bericht'),
					badge: pick('melding', ['ja', 'nee']) === 'ja'
				}));
			}

			if (opt('open', '')) {
				var hours = parseHours(opt('open', ''));
				if (hours) {
					a.setAttribute('data-ftwa-hours', JSON.stringify(hours));
					a.setAttribute('data-ftwa-tz', 'Europe/Amsterdam');
					if (opt('tekst-gesloten', '')) {
						a.setAttribute('data-ftwa-closed', opt('tekst-gesloten', ''));
					} else {
						a.hidden = true;
					}
				} else {
					warn('data-open klopt niet, de knop is nu altijd zichtbaar. Voorbeeld: ma-vr 09:00-17:00, za 10:00-14:00');
				}
			}
			document.body.appendChild(a);
		}
		behaviour();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', mount);
	} else {
		mount();
	}
})();
