jQuery(function ($) {
	'use strict';
	$('.ftwa-color').wpColorPicker();

	$('.ftwa-pick').on('click', function () {
		var field = $('#' + $(this).data('field'));
		var frame = wp.media({ title: 'Kies een afbeelding', library: { type: 'image' }, multiple: false });
		frame.on('select', function () {
			field.val(frame.state().get('selection').first().toJSON().url);
		});
		frame.open();
	});
});
