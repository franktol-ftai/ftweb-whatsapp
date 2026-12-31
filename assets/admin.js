jQuery(function ($) {
	'use strict';
	$('.ftwa-color').wpColorPicker();

	var frame;
	$('#ftwa_icon_pick').on('click', function () {
		if (!frame) {
			frame = wp.media({ title: 'Kies een icoon', library: { type: 'image' }, multiple: false });
			frame.on('select', function () {
				$('#ftwa_icon').val(frame.state().get('selection').first().toJSON().url);
			});
		}
		frame.open();
	});
});
