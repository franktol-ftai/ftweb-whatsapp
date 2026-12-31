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
