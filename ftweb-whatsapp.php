<?php
/**
 * Plugin Name:       FTWeb WhatsApp
 * Description:       Lichte WhatsApp-knop met chatvenster: zwevend op de hele site of los te plaatsen met een shortcode. Zonder externe scripts of cookies.
 * Version:           1.2.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            FT Webdiensten
 * Author URI:        https://ftweb.nl
 * License:           GPL-2.0-or-later
 * Text Domain:       ftweb-whatsapp
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * Automatische updates vanuit GitHub (releases van franktol-ftai/ftweb-whatsapp).
 * Alleen in het beheer, bij WP-cron en WP-CLI; bij gewone bezoeken niet nodig.
 */
if ( is_admin() || wp_doing_cron() || ( defined( 'WP_CLI' ) && WP_CLI ) ) {
	require_once __DIR__ . '/lib/plugin-update-checker/plugin-update-checker.php';
	$ftweb_whatsapp_updater = \YahnisElsts\PluginUpdateChecker\v6\PucFactory::buildUpdateChecker(
		'https://github.com/franktol-ftai/ftweb-whatsapp/',
		__FILE__,
		'ftweb-whatsapp'
	);
	$ftweb_whatsapp_updater->getVcsApi()->enableReleaseAssets(
		'/ftweb-whatsapp\.zip/',
		\YahnisElsts\PluginUpdateChecker\v6p0\Vcs\Api::REQUIRE_RELEASE_ASSETS
	);
}

final class FTWeb_WhatsApp {

	const VERSION = '1.2.0';
	const OPTION  = 'ftweb_whatsapp';
	const PAGE    = 'ftweb-whatsapp';

	private static $days = array(
		1 => 'Maandag',
		2 => 'Dinsdag',
		3 => 'Woensdag',
		4 => 'Donderdag',
		5 => 'Vrijdag',
		6 => 'Zaterdag',
		7 => 'Zondag',
	);

	private static $avatars = array(
		'wolkje'      => 'Wolkje',
		'noor'        => 'Noor',
		'sem'         => 'Sem',
		'bouwer'      => 'Bouwer',
		'servicedesk' => 'Servicedesk',
		'initialen'   => 'Initialen',
	);

	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'admin_menu' ) );
		add_action( 'admin_init', array( __CLASS__, 'register_settings' ) );
		add_action( 'admin_enqueue_scripts', array( __CLASS__, 'admin_assets' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( __CLASS__, 'action_links' ) );

		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'assets' ) );
		add_action( 'wp_footer', array( __CLASS__, 'render_floating' ), 20 );
		add_shortcode( 'ftweb_whatsapp', array( __CLASS__, 'shortcode' ) );

		add_filter( 'auto_update_plugin', array( __CLASS__, 'auto_update' ), 10, 2 );

		add_action( 'add_option_' . self::OPTION, array( __CLASS__, 'purge_cache' ) );
		add_action( 'update_option_' . self::OPTION, array( __CLASS__, 'purge_cache' ) );
	}

	/* ---------------------------------------------------------------------
	 * Instellingen
	 * ------------------------------------------------------------------- */

	public static function defaults() {
		return array(
			'enabled'     => 1,
			'number'      => '',
			'message'     => 'Hallo, ik heb een vraag via jullie website.',
			'label'       => 'App ons',
			'style'       => 'round',
			'size'        => 56,
			'position'    => 'right',
			'device'      => 'all',
			'mobile_icon' => 1,
			'offset_x'    => 20,
			'offset_y'    => 20,
			'offset_y_m'  => 16,
			'bg'          => '#0f7f43',
			'color'       => '#ffffff',
			'icon'        => '',
			'chat'        => 1,
			'chat_name'   => '',
			'chat_sub'    => 'online',
			'chat_photo'  => '',
			'chat_avatar' => 'wolkje',
			'chat_greet'  => '{groet}, waarmee kunnen we je helpen? Stel je vraag gerust via WhatsApp.',
			'chat_input'  => 'Typ een bericht',
			'badge'       => 1,
			'exclude'     => '',
			'hours_on'    => 0,
			'hours'       => array(),
			'closed'      => 'hide',
			'closed_text' => 'Laat een bericht achter',
		);
	}

	public static function settings() {
		$saved = get_option( self::OPTION, array() );
		return wp_parse_args( is_array( $saved ) ? $saved : array(), self::defaults() );
	}

	/** Zet 06-12345678, +31 (0)6..., 0031 6... om naar 31612345678. */
	public static function normalize_number( $raw ) {
		$raw   = trim( (string) $raw );
		$plus  = 0 === strpos( $raw, '+' );
		$digits = preg_replace( '/\D+/', '', $raw );
		if ( ! $plus && 0 === strpos( $digits, '00' ) ) {
			$digits = substr( $digits, 2 );
		} elseif ( ! $plus && 0 === strpos( $digits, '0' ) ) {
			$digits = '31' . substr( $digits, 1 );
		}
		if ( 0 === strpos( $digits, '310' ) ) {
			$digits = '31' . substr( $digits, 3 );
		}
		return preg_match( '/^[1-9]\d{7,14}$/', $digits ) ? $digits : '';
	}

	public static function register_settings() {
		register_setting(
			self::PAGE,
			self::OPTION,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( __CLASS__, 'sanitize' ),
			)
		);
	}

	public static function sanitize( $in ) {
		$in  = is_array( $in ) ? $in : array();
		$d   = self::defaults();
		$out = array();

		foreach ( array( 'enabled', 'mobile_icon', 'hours_on', 'chat', 'badge' ) as $key ) {
			$out[ $key ] = empty( $in[ $key ] ) ? 0 : 1;
		}

		$raw           = isset( $in['number'] ) ? sanitize_text_field( $in['number'] ) : '';
		$out['number'] = self::normalize_number( $raw );
		if ( '' !== $raw && '' === $out['number'] ) {
			$out['number'] = self::settings()['number'];
			self::error( 'Het telefoonnummer klopt niet en is niet gewijzigd. Gebruik bijvoorbeeld 06 12345678 of +31 6 12345678.' );
		}

		$out['message']     = isset( $in['message'] ) ? sanitize_textarea_field( $in['message'] ) : '';
		$out['chat_greet']  = isset( $in['chat_greet'] ) ? sanitize_textarea_field( $in['chat_greet'] ) : '';
		foreach ( array( 'label', 'closed_text', 'chat_name', 'chat_sub', 'chat_input' ) as $key ) {
			$out[ $key ] = isset( $in[ $key ] ) ? sanitize_text_field( $in[ $key ] ) : '';
		}
		foreach ( array( 'icon', 'chat_photo' ) as $key ) {
			$out[ $key ] = isset( $in[ $key ] ) ? esc_url_raw( $in[ $key ], array( 'http', 'https' ) ) : '';
		}
		// Een leeg venster zou er kapot uitzien.
		if ( '' === $out['chat_greet'] ) {
			$out['chat_greet'] = $d['chat_greet'];
		}
		$out['size'] = isset( $in['size'] ) && is_numeric( $in['size'] ) ? max( 44, min( 80, (int) $in['size'] ) ) : $d['size'];

		$choices = array(
			'style'    => array( 'pill', 'round' ),
			'position' => array( 'right', 'left' ),
			'device'   => array( 'all', 'mobile', 'desktop' ),
			'closed'   => array( 'hide', 'text' ),
			'chat_avatar' => array_keys( self::$avatars ),
		);
		foreach ( $choices as $key => $allowed ) {
			$out[ $key ] = isset( $in[ $key ] ) && in_array( $in[ $key ], $allowed, true ) ? $in[ $key ] : $d[ $key ];
		}

		foreach ( array( 'offset_x', 'offset_y', 'offset_y_m' ) as $key ) {
			$out[ $key ] = isset( $in[ $key ] ) && is_numeric( $in[ $key ] ) ? max( 0, min( 400, (int) $in[ $key ] ) ) : $d[ $key ];
		}

		foreach ( array( 'bg', 'color' ) as $key ) {
			$hex         = isset( $in[ $key ] ) ? sanitize_hex_color( $in[ $key ] ) : '';
			$out[ $key ] = $hex ? $hex : $d[ $key ];
		}

		$ids            = isset( $in['exclude'] ) ? wp_parse_id_list( sanitize_text_field( $in['exclude'] ) ) : array();
		$out['exclude'] = implode( ', ', array_filter( $ids ) );

		$out['hours'] = array();
		foreach ( self::$days as $n => $name ) {
			$from = isset( $in['hours'][ $n ]['from'] ) ? self::time( $in['hours'][ $n ]['from'] ) : '';
			$to   = isset( $in['hours'][ $n ]['to'] ) ? self::time( $in['hours'][ $n ]['to'] ) : '';
			if ( '' === $from && '' === $to ) {
				continue;
			}
			if ( '' === $from || '' === $to || $from >= $to ) {
				self::error( $name . ': vul een begintijd in die vóór de eindtijd ligt. Deze dag staat nu op gesloten.' );
				continue;
			}
			$out['hours'][ $n ] = array(
				'from' => $from,
				'to'   => $to,
			);
		}

		return $out;
	}

	private static function time( $value ) {
		$value = is_string( $value ) ? trim( $value ) : '';
		return preg_match( '/^([01]\d|2[0-3]):[0-5]\d$/', $value ) ? $value : '';
	}

	private static function error( $message ) {
		if ( function_exists( 'add_settings_error' ) ) {
			add_settings_error( self::OPTION, md5( $message ), $message );
		}
	}

	/** Updates installeren zich vanzelf. Uitzetten: define( 'FTWEB_WHATSAPP_NO_AUTO_UPDATE', true ); */
	public static function auto_update( $update, $item ) {
		if ( isset( $item->plugin ) && plugin_basename( __FILE__ ) === $item->plugin ) {
			return ! ( defined( 'FTWEB_WHATSAPP_NO_AUTO_UPDATE' ) && FTWEB_WHATSAPP_NO_AUTO_UPDATE );
		}
		return $update;
	}

	/** Pagina's staan vaak in de cache van de host, dus legen na opslaan. */
	public static function purge_cache() {
		if ( function_exists( 'sg_cachepress_purge_cache' ) ) {
			sg_cachepress_purge_cache();
		}
		if ( function_exists( 'rocket_clean_domain' ) ) {
			rocket_clean_domain();
		}
		if ( function_exists( 'wp_cache_clear_cache' ) ) {
			wp_cache_clear_cache();
		}
		if ( function_exists( 'w3tc_flush_all' ) ) {
			w3tc_flush_all();
		}
		do_action( 'litespeed_purge_all' );
	}

	/* ---------------------------------------------------------------------
	 * Voorkant
	 * ------------------------------------------------------------------- */

	private static function is_builder() {
		// phpcs:disable WordPress.Security.NonceVerification.Recommended
		foreach ( array( 'ct_builder', 'oxygen_iframe', 'et_fb', 'elementor-preview', 'breakdance_iframe', 'bricks', 'fl_builder' ) as $key ) {
			if ( isset( $_GET[ $key ] ) ) {
				return true;
			}
		}
		// phpcs:enable
		return false;
	}

	private static function show_floating() {
		$s    = self::settings();
		$show = $s['enabled'] && '' !== $s['number'] && ! self::is_builder();
		if ( $show && '' !== $s['exclude'] && is_singular() ) {
			$show = ! in_array( (int) get_queried_object_id(), wp_parse_id_list( $s['exclude'] ), true );
		}
		return (bool) apply_filters( 'ftweb_whatsapp_show', $show );
	}

	public static function assets() {
		wp_register_style( 'ftweb-whatsapp', plugins_url( 'assets/style.css', __FILE__ ), array(), self::VERSION );
		wp_register_script( 'ftweb-whatsapp', plugins_url( 'assets/script.js', __FILE__ ), array(), self::VERSION, true );
		if ( self::show_floating() ) {
			self::enqueue();
		}
	}

	private static function enqueue() {
		wp_enqueue_style( 'ftweb-whatsapp' );
		wp_enqueue_script( 'ftweb-whatsapp' );
	}

	private static function url( $number, $message ) {
		if ( is_singular() ) {
			$title = get_the_title( get_queried_object_id() );
			$url   = get_permalink( get_queried_object_id() );
		} else {
			global $wp;
			$title = wp_get_document_title();
			$url   = home_url( '/' . ( isset( $wp->request ) ? $wp->request : '' ) );
		}
		$title   = html_entity_decode( wp_strip_all_tags( $title ), ENT_QUOTES, 'UTF-8' );
		$message = trim( strtr( str_replace( "\r", '', $message ), array( '{pagina}' => $title, '{url}' => $url ) ) );

		return 'https://wa.me/' . $number . ( '' !== $message ? '?text=' . rawurlencode( $message ) : '' );
	}

	private static function icon( $icon ) {
		if ( '' !== $icon ) {
			return '<img class="ftwa__icon" src="' . esc_url( $icon ) . '" alt="" width="28" height="28">';
		}
		return '<svg class="ftwa__icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.5c5.8 0 10 3.7 10 8.6s-4.2 8.6-10 8.6c-1 0-2-.1-2.9-.35L4.3 21.8c-.5.25-1-.2-.85-.7l1-3.5C2.9 16 2 13.7 2 11.1c0-4.9 4.2-8.6 10-8.6Z"/><g fill="var(--ftwa-bg)"><ellipse cx="8.7" cy="9.3" rx="1.25" ry="1.65"/><ellipse cx="15.3" cy="9.3" rx="1.25" ry="1.65"/></g><path fill="none" stroke="var(--ftwa-bg)" stroke-width="1.8" stroke-linecap="round" d="M7.8 13.2c1 1.7 2.5 2.5 4.2 2.5s3.2-.8 4.2-2.5"/></svg>';
	}

	/** Alle waarden worden hier ge-escaped. */
	private static function link( $number, $message, $label, $classes, $vars, $extra = '', $round = false ) {
		$style = '';
		foreach ( $vars as $name => $value ) {
			$style .= $name . ':' . $value . ';';
		}
		$text = '' !== $label ? $label : 'WhatsApp';
		// esc_attr in plaats van esc_url: esc_url verwijdert de regeleinden (%0A) uit het bericht.
		return '<a class="' . esc_attr( implode( ' ', $classes ) ) . '" style="' . esc_attr( $style ) . '" href="' . esc_attr( self::url( $number, $message ) ) . '" target="_blank" rel="noopener nofollow"' . $extra . '>'
			. self::icon( self::settings()['icon'] )
			. '<span class="' . ( $round ? 'ftwa__sr' : 'ftwa__label' ) . '">' . esc_html( $text ) . '</span>'
			. '<span class="ftwa__sr"> (opent WhatsApp)</span></a>';
	}

	/** Leeg bij initialen: die maakt het script zelf uit de naam. */
	private static function avatar_url( $avatar ) {
		return 'initialen' === $avatar || ! isset( self::$avatars[ $avatar ] ) ? '' : plugins_url( 'assets/poppetjes/' . $avatar . '.svg', __FILE__ );
	}

	public static function render_floating() {
		if ( ! self::show_floating() ) {
			return;
		}
		$s       = self::settings();
		$round   = 'round' === $s['style'];
		$classes = array( 'ftwa', 'ftwa--float', 'ftwa--' . $s['position'], 'ftwa--' . $s['style'] );
		if ( 'all' !== $s['device'] ) {
			$classes[] = 'ftwa--only-' . $s['device'];
		}
		if ( ! $round && $s['mobile_icon'] ) {
			$classes[] = 'ftwa--mobile-icon';
		}

		$extra = '';
		if ( $s['hours_on'] ) {
			// De browser bepaalt open of dicht, zodat het ook klopt bij pagina's uit de cache.
			$tz     = wp_timezone_string();
			$tz     = false !== strpos( $tz, '/' ) ? $tz : 'Europe/Amsterdam';
			$extra .= ' data-ftwa-hours="' . esc_attr( wp_json_encode( (object) $s['hours'] ) ) . '" data-ftwa-tz="' . esc_attr( $tz ) . '"';
			if ( 'hide' === $s['closed'] ) {
				$extra .= ' hidden';
			} else {
				$extra .= ' data-ftwa-closed="' . esc_attr( $s['closed_text'] ) . '"';
			}
		}

		if ( $s['chat'] ) {
			$name   = '' !== $s['chat_name'] ? $s['chat_name'] : html_entity_decode( get_bloginfo( 'name' ), ENT_QUOTES, 'UTF-8' );
			$extra .= ' data-ftwa-chat="' . esc_attr(
				wp_json_encode(
					array(
						'name'        => $name,
						'sub'         => $s['chat_sub'],
						'photo'       => '' !== $s['chat_photo'] ? $s['chat_photo'] : self::avatar_url( $s['chat_avatar'] ),
						'greet'       => $s['chat_greet'],
						'placeholder' => $s['chat_input'],
						'badge'       => (bool) $s['badge'],
					)
				)
			) . '"';
		}

		$vars = array(
			'--ftwa-bg'    => $s['bg'],
			'--ftwa-color' => $s['color'],
			'--ftwa-size'  => (int) $s['size'] . 'px',
			'--ftwa-x'     => (int) $s['offset_x'] . 'px',
			'--ftwa-y'     => (int) $s['offset_y'] . 'px',
			'--ftwa-y-m'   => (int) $s['offset_y_m'] . 'px',
		);
		echo self::link( $s['number'], $s['message'], $s['label'], $classes, $vars, $extra, $round ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	}

	public static function shortcode( $atts ) {
		$s    = self::settings();
		$atts = shortcode_atts(
			array(
				'tekst'   => $s['label'],
				'bericht' => $s['message'],
				'nummer'  => $s['number'],
			),
			$atts,
			'ftweb_whatsapp'
		);

		$number = self::normalize_number( $atts['nummer'] === $s['number'] ? '+' . $s['number'] : $atts['nummer'] );
		if ( '' === $number ) {
			return current_user_can( 'manage_options' ) ? '<p><em>FTWeb WhatsApp: vul een geldig telefoonnummer in (alleen beheerders zien dit).</em></p>' : '';
		}

		self::enqueue();
		$vars = array(
			'--ftwa-bg'    => $s['bg'],
			'--ftwa-color' => $s['color'],
		);
		return self::link( $number, $atts['bericht'], $atts['tekst'], array( 'ftwa', 'ftwa--inline', 'ftwa--pill' ), $vars );
	}

	/* ---------------------------------------------------------------------
	 * Beheer
	 * ------------------------------------------------------------------- */

	public static function admin_menu() {
		add_options_page( 'FTWeb WhatsApp', 'FTWeb WhatsApp', 'manage_options', self::PAGE, array( __CLASS__, 'settings_page' ) );
	}

	public static function action_links( $links ) {
		array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=' . self::PAGE ) ) . '">Instellingen</a>' );
		return $links;
	}

	public static function admin_assets( $hook ) {
		if ( 'settings_page_' . self::PAGE !== $hook ) {
			return;
		}
		wp_enqueue_media();
		wp_enqueue_style( 'wp-color-picker' );
		wp_enqueue_script( 'ftweb-whatsapp-admin', plugins_url( 'assets/admin.js', __FILE__ ), array( 'jquery', 'wp-color-picker' ), self::VERSION, true );
	}

	private static function name( $key ) {
		return self::OPTION . '[' . $key . ']';
	}

	private static function select( $key, $value, $options ) {
		echo '<select id="ftwa_' . esc_attr( $key ) . '" name="' . esc_attr( self::name( $key ) ) . '">';
		foreach ( $options as $k => $label ) {
			echo '<option value="' . esc_attr( $k ) . '"' . selected( $value, $k, false ) . '>' . esc_html( $label ) . '</option>';
		}
		echo '</select>';
	}

	private static function checkbox( $key, $value, $label ) {
		echo '<label><input type="checkbox" name="' . esc_attr( self::name( $key ) ) . '" value="1"' . checked( $value, 1, false ) . '> ' . esc_html( $label ) . '</label>';
	}

	private static function input( $key, $value, $type = 'text', $class = 'regular-text' ) {
		echo '<input type="' . esc_attr( $type ) . '" id="ftwa_' . esc_attr( $key ) . '" class="' . esc_attr( $class ) . '" name="' . esc_attr( self::name( $key ) ) . '" value="' . esc_attr( $value ) . '"' . ( 'number' === $type ? ( 'size' === $key ? ' min="44" max="80"' : ' min="0" max="400"' ) : '' ) . '>';
	}

	private static function picker( $key ) {
		echo ' <button type="button" class="button ftwa-pick" data-field="ftwa_' . esc_attr( $key ) . '">Kies uit Media</button>';
	}

	private static function row( $label, $for = '' ) {
		echo '<tr><th scope="row">' . ( $for ? '<label for="ftwa_' . esc_attr( $for ) . '">' . esc_html( $label ) . '</label>' : esc_html( $label ) ) . '</th><td>';
	}

	private static function end( $description = '' ) {
		echo ( $description ? '<p class="description">' . wp_kses( $description, array( 'code' => array() ) ) . '</p>' : '' ) . '</td></tr>';
	}

	public static function settings_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$s      = self::settings();
		$number = '' !== $s['number'] ? '+' . $s['number'] : '';
		?>
		<div class="wrap">
			<h1>FTWeb WhatsApp</h1>
			<?php if ( '' === $number ) : ?>
				<div class="notice notice-info inline"><p>Vul een telefoonnummer in. Daarna verschijnt de knop op de site.</p></div>
			<?php endif; ?>
			<form method="post" action="options.php">
				<?php settings_fields( self::PAGE ); ?>

				<h2>Algemeen</h2>
				<table class="form-table" role="presentation">
					<?php
					self::row( 'Zwevende knop' );
					self::checkbox( 'enabled', $s['enabled'], 'Tonen op de hele site' );
					self::end( 'Uitgezet? Dan blijft de shortcode gewoon werken.' );

					self::row( 'Telefoonnummer', 'number' );
					self::input( 'number', $number, 'text' );
					self::end( 'Bijvoorbeeld 06 12345678 of +31 6 12345678. Het nummer moet actief zijn op WhatsApp.' );

					self::row( 'Standaardbericht', 'message' );
					echo '<textarea id="ftwa_message" class="large-text" rows="3" name="' . esc_attr( self::name( 'message' ) ) . '">' . esc_textarea( $s['message'] ) . '</textarea>';
					self::end( 'Staat alvast klaar in WhatsApp als de bezoeker zelf niets typt. Gebruik <code>{pagina}</code> voor de paginatitel en <code>{url}</code> voor het adres van de pagina.' );
					?>
				</table>

				<h2>Chatvenster</h2>
				<table class="form-table" role="presentation">
					<?php
					self::row( 'Chatvenster' );
					self::checkbox( 'chat', $s['chat'], 'Eerst een chatvenster openen als iemand op de zwevende knop klikt' );
					self::end( 'De bezoeker typt een bericht en gaat daarna verder in WhatsApp. Uitgezet opent de knop meteen WhatsApp.' );

					self::row( 'Naam', 'chat_name' );
					self::input( 'chat_name', $s['chat_name'] );
					self::end( 'Van een persoon of het bedrijf. Leeg laten voor de naam van de site.' );

					self::row( 'Regel onder de naam', 'chat_sub' );
					self::input( 'chat_sub', $s['chat_sub'] );
					self::end( 'Bijvoorbeeld <code>online</code> of <code>Reageert meestal binnen een uur</code>. Buiten openingstijden staat hier de tekst die je onderaan bij Openingstijden invult.' );

					self::row( 'Poppetje' );
					echo '<fieldset style="display:flex;flex-wrap:wrap;gap:18px"><legend class="screen-reader-text">Poppetje</legend>';
					foreach ( self::$avatars as $key => $label ) {
						$img = self::avatar_url( $key );
						$css = 'display:block;width:56px;height:56px;margin:0 auto 6px;border-radius:50%;';
						echo '<label style="text-align:center">';
						echo $img ? '<img src="' . esc_url( $img ) . '" alt="" style="' . esc_attr( $css ) . '">' : '<span aria-hidden="true" style="' . esc_attr( $css . 'background:linear-gradient(135deg,#d9480f,#b0246b);color:#fff;font:700 20px/56px sans-serif' ) . '">AB</span>';
						echo '<input type="radio" name="' . esc_attr( self::name( 'chat_avatar' ) ) . '" value="' . esc_attr( $key ) . '"' . checked( $s['chat_avatar'], $key, false ) . '>' . esc_html( $label ) . '</label>';
					}
					echo '</fieldset>';
					self::end( 'Initialen worden vanzelf uit de naam gemaakt.' );

					self::row( 'Eigen foto', 'chat_photo' );
					self::input( 'chat_photo', $s['chat_photo'], 'url' );
					self::picker( 'chat_photo' );
					self::end( 'Een vierkante foto of logo werkt het best. Een eigen foto gaat voor het poppetje.' );

					self::row( 'Welkomstbericht', 'chat_greet' );
					echo '<textarea id="ftwa_chat_greet" class="large-text" rows="3" name="' . esc_attr( self::name( 'chat_greet' ) ) . '">' . esc_textarea( $s['chat_greet'] ) . '</textarea>';
					self::end( '<code>{groet}</code> wordt Goedemorgen, Goedemiddag of Goedenavond.' );

					self::row( 'Tekst in het invoerveld', 'chat_input' );
					self::input( 'chat_input', $s['chat_input'] );
					self::end();

					self::row( 'Melding' );
					self::checkbox( 'badge', $s['badge'], 'Rood bolletje met 1 op de knop tonen tot het venster is geopend' );
					self::end();
					?>
				</table>

				<h2>Uiterlijk</h2>
				<table class="form-table" role="presentation">
					<?php
					self::row( 'Vorm', 'style' );
					self::select( 'style', $s['style'], array( 'round' => 'Alleen icoon (rond)', 'pill' => 'Icoon met tekst' ) );
					self::end();

					self::row( 'Grootte van de ronde knop (px)', 'size' );
					self::input( 'size', $s['size'], 'number', 'small-text' );
					self::end( 'Tussen 44 en 80. Geldt ook voor het icoon op mobiel.' );

					self::row( 'Tekst op de knop', 'label' );
					self::input( 'label', $s['label'] );
					echo '<br><br>';
					self::checkbox( 'mobile_icon', $s['mobile_icon'], 'Op mobiel alleen het icoon tonen' );
					self::end();

					self::row( 'Achtergrondkleur', 'bg' );
					self::input( 'bg', $s['bg'], 'text', 'ftwa-color' );
					self::end();

					self::row( 'Kleur van tekst en icoon', 'color' );
					self::input( 'color', $s['color'], 'text', 'ftwa-color' );
					self::end();

					self::row( 'Eigen icoon', 'icon' );
					self::input( 'icon', $s['icon'], 'url' );
					self::picker( 'icon' );
					self::end( 'Leeg laten voor de standaard smiley. Een eigen icoon houdt zijn eigen kleuren.' );
					?>
				</table>

				<h2>Plaats</h2>
				<table class="form-table" role="presentation">
					<?php
					self::row( 'Kant', 'position' );
					self::select( 'position', $s['position'], array( 'right' => 'Rechtsonder', 'left' => 'Linksonder' ) );
					self::end();

					self::row( 'Tonen op', 'device' );
					self::select( 'device', $s['device'], array( 'all' => 'Alle apparaten', 'mobile' => 'Alleen mobiel', 'desktop' => 'Alleen desktop en tablet' ) );
					self::end();

					self::row( 'Afstand tot de zijkant (px)', 'offset_x' );
					self::input( 'offset_x', $s['offset_x'], 'number', 'small-text' );
					self::end();

					self::row( 'Afstand tot de onderkant (px)', 'offset_y' );
					self::input( 'offset_y', $s['offset_y'], 'number', 'small-text' );
					self::end( 'Verhoog dit als er al een chatbot of naar-boven-knop in dezelfde hoek staat.' );

					self::row( 'Afstand onderkant op mobiel (px)', 'offset_y_m' );
					self::input( 'offset_y_m', $s['offset_y_m'], 'number', 'small-text' );
					self::end();

					self::row( 'Niet tonen op', 'exclude' );
					self::input( 'exclude', $s['exclude'] );
					self::end( 'ID\'s van pagina\'s of berichten, gescheiden door komma\'s. Bijvoorbeeld <code>12, 48</code>.' );
					?>
				</table>

				<h2>Openingstijden</h2>
				<table class="form-table" role="presentation">
					<?php
					self::row( 'Openingstijden' );
					self::checkbox( 'hours_on', $s['hours_on'], 'Rekening houden met openingstijden' );
					self::end( 'Geldt voor de zwevende knop. Laat een dag leeg als er dan gesloten is.' );

					self::row( 'Tijden' );
					foreach ( self::$days as $n => $day ) {
						$h = isset( $s['hours'][ $n ] ) ? $s['hours'][ $n ] : array( 'from' => '', 'to' => '' );
						echo '<p><span style="display:inline-block;width:100px">' . esc_html( $day ) . '</span>';
						foreach ( array( 'from' => 'van', 'to' => 'tot' ) as $k => $word ) {
							echo ' <input type="time" aria-label="' . esc_attr( $day . ' ' . $word ) . '" name="' . esc_attr( self::name( 'hours' ) . '[' . $n . '][' . $k . ']' ) . '" value="' . esc_attr( $h[ $k ] ) . '">';
							echo 'from' === $k ? ' tot' : '';
						}
						echo '</p>';
					}
					self::end();

					self::row( 'Buiten openingstijden', 'closed' );
					self::select( 'closed', $s['closed'], array( 'hide' => 'Knop verbergen', 'text' => 'Andere tekst tonen' ) );
					self::end();

					self::row( 'Tekst buiten openingstijden', 'closed_text' );
					self::input( 'closed_text', $s['closed_text'] );
					self::end( 'Komt op de knop (als die tekst toont) en onder de naam in het chatvenster.' );
					?>
				</table>

				<?php submit_button(); ?>
			</form>

			<h2>Knop los plaatsen</h2>
			<p>Gebruik <code>[ftweb_whatsapp]</code> op een pagina of in een builder. Eigen tekst, bericht of nummer kan ook:</p>
			<p><code>[ftweb_whatsapp tekst="Vraag een offerte aan" bericht="Hallo, ik wil graag een offerte." nummer="0612345678"]</code></p>
		</div>
		<?php
	}
}

FTWeb_WhatsApp::init();
