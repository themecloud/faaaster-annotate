<?php

/**
 * Plugin Name: Faaaster Annotations
 * Description: Visual feedback & collaboration on your WordPress website — leave annotations directly on the front-end.
 * Version: 2.1.3
 * Author: Faaaster.io
 * Author URI: https://www.faaaster.io/
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 */

if (!defined('ABSPATH')) {
    exit;
}

define('FAAASTER_ANNOTATE_VERSION', '2.1.3');

/**
 * Decide whether the widget should load for this request.
 * Same gating rules as v1: trial_bypass cookie required, "disabled" flag in
 * the faaaster-annotate cookie wins unless the request carries ?t= (share
 * link) or ?fa_panel= (the dashboard's « Ouvrir sur le site », which opens
 * the agent's panel), or is the page the panel's shell shows in its frame.
 */
function faaaster_annotate_should_load()
{
    if (!isset($_COOKIE['trial_bypass'])) {
        return false;
    }

    if (!defined('APP_ID') || !defined('BRANCH') || !APP_ID || !BRANCH) {
        return false;
    }

    if (
        isset($_COOKIE['faaaster-annotate']) &&
        !isset($_GET['t']) &&
        !isset($_GET['fa_panel']) &&
        !faaaster_annotate_framed()
    ) {
        $state = json_decode(stripslashes($_COOKIE['faaaster-annotate']));
        if ($state && !empty($state->disabled)) {
            return false;
        }
    }

    return true;
}

/**
 * A page of the site shown in a frame of the site itself: the browser says
 * so (Fetch Metadata). The panel's shell shows its page that way; the widget
 * runs there only below the shell (src/lib/shell.js).
 */
function faaaster_annotate_framed()
{
    return isset($_SERVER['HTTP_SEC_FETCH_DEST'], $_SERVER['HTTP_SEC_FETCH_SITE']) &&
        $_SERVER['HTTP_SEC_FETCH_DEST'] === 'iframe' &&
        $_SERVER['HTTP_SEC_FETCH_SITE'] === 'same-origin';
}

add_action('wp_enqueue_scripts', 'faaaster_annotate_enqueue');

function faaaster_annotate_bundle_version()
{
    $bundle = plugin_dir_path(__FILE__) . 'dist/faaaster-annotate.js';
    return file_exists($bundle) ? FAAASTER_ANNOTATE_VERSION . '-' . filemtime($bundle) : null;
}

function faaaster_annotate_enqueue()
{
    if (!faaaster_annotate_should_load()) {
        return;
    }

    $version = faaaster_annotate_bundle_version();
    if (!$version) {
        return;
    }

    wp_enqueue_script(
        'faaaster-annotate',
        plugin_dir_url(__FILE__) . 'dist/faaaster-annotate.js',
        array(),
        $version,
        true
    );

    wp_localize_script('faaaster-annotate', 'appConfig', faaaster_annotate_config());
}

/** What the widget reads (src/config.js). */
function faaaster_annotate_config()
{
    // Identity: WP user if logged in, otherwise optional ?user= / ?email=
    // from share links (the widget falls back to its own cookie / modal).
    $username = null;
    $email = null;
    $current_user = wp_get_current_user();
    if ($current_user->exists()) {
        $username = $current_user->user_login;
        $email = $current_user->user_email;
    }
    if (isset($_GET['user'])) {
        $username = sanitize_text_field(wp_unslash($_GET['user']));
    }
    if (isset($_GET['email'])) {
        $email = sanitize_email(wp_unslash($_GET['email']));
    }

    return array(
        'locale' => get_locale(),
        'user' => $username,
        'email' => $email,
        'annotate' => isset($_GET['annotate']) ? sanitize_text_field(wp_unslash($_GET['annotate'])) : false,
        'disabled' => false,
        'restBase' => esc_url_raw(rest_url()),
        // The agent's panel: an iframe of Faaaster's host for this site,
        // shown only with the marker fa_panel (src/lib/panel.js).
        'agent' => array(
            'host' => faaaster_annotate_host(),
            'applicationId' => (string) APP_ID,
            'instanceName' => (string) BRANCH,
        ),
        // The Faaaster stylesheet, which the shell swaps in place when only
        // it changed (§ 10).
        'retouches' => content_url('faaaster/retouches.css'),
    );
}

/**
 * The agent's panel with the page in a frame (conception du panneau, § 4,
 * « Navigation », N3): for ?fa_panel=1, a shell instead of the page. The
 * sidebar sits on its right; on its left, a frame of the same origin shows
 * the page, without the marker. Reloading the page or going to another page
 * of the site reloads the frame only: the agent's iframe and its
 * conversation stay. ?fa_panel=page keeps the panel in the page itself, for
 * a page that refuses the frame.
 *
 * Nothing of the theme or of the other plugins runs in the shell: it holds
 * the widget's bundle and the frame, nothing else.
 */
add_action('template_redirect', 'faaaster_annotate_shell', 0);

function faaaster_annotate_shell()
{
    if (!isset($_GET['fa_panel']) || $_GET['fa_panel'] !== '1') {
        return;
    }
    if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'GET') {
        return;
    }
    if (is_feed() || is_robots() || is_trackback() || is_embed() || !faaaster_annotate_should_load()) {
        return;
    }
    $version = faaaster_annotate_bundle_version();
    if (!$version) {
        return;
    }

    $config = faaaster_annotate_config();
    $config['shell'] = true;
    $page = remove_query_arg('fa_panel');
    $icon = get_site_icon_url(32);
    $charset = get_bloginfo('charset');

    nocache_headers();
    header('Content-Type: text/html; charset=' . $charset);
    header('X-Robots-Tag: noindex, nofollow');

    echo '<!DOCTYPE html>' . "\n";
    echo '<html lang="' . esc_attr(get_bloginfo('language')) . '">' . "\n";
    echo '<head>' . "\n";
    echo '<meta charset="' . esc_attr($charset) . '">' . "\n";
    echo '<meta name="viewport" content="width=device-width, initial-scale=1">' . "\n";
    echo '<meta name="robots" content="noindex, nofollow">' . "\n";
    echo '<title>' . esc_html(wp_get_document_title()) . '</title>' . "\n";
    if ($icon) {
        echo '<link rel="icon" href="' . esc_url($icon) . '">' . "\n";
    }
    // The frame takes what the sidebar (400 px, src/styles.css) leaves; on a
    // phone the sidebar covers it.
    echo '<style>html,body{margin:0;height:100%;overflow:hidden;background:#fff}'
        . '#faaaster-shell-page{position:fixed;top:0;left:0;width:100%;height:100%;border:0;display:block}'
        . '@media (min-width:640px){body.fa-shell-sidebar #faaaster-shell-page{width:calc(100% - 400px)}}'
        . '</style>' . "\n";
    echo '<script>window.appConfig = ' . wp_json_encode($config, JSON_HEX_TAG | JSON_HEX_AMP) . ';</script>' . "\n";
    echo '</head>' . "\n";
    echo '<body class="fa-shell-sidebar">' . "\n";
    echo '<iframe id="faaaster-shell-page" src="' . esc_url($page) . '" title="'
        . esc_attr(get_bloginfo('name')) . '"></iframe>' . "\n";
    echo '<script src="' . esc_url(add_query_arg('ver', $version, plugin_dir_url(__FILE__) . 'dist/faaaster-annotate.js')) . '"></script>' . "\n";
    echo '</body>' . "\n";
    echo '</html>' . "\n";
    exit;
}

/**
 * A plugin that forbids every frame (X-Frame-Options: DENY) would leave the
 * shell's frame empty: for the page the shell frames, the site's own origin
 * may frame it (SAMEORIGIN), nothing more.
 */
add_action('template_redirect', 'faaaster_annotate_frame_headers', PHP_INT_MAX);

function faaaster_annotate_frame_headers()
{
    if (headers_sent() || !faaaster_annotate_framed() || !faaaster_annotate_should_load()) {
        return;
    }
    foreach (headers_list() as $header) {
        if (preg_match('/^X-Frame-Options:\s*DENY\b/i', $header)) {
            header_remove('X-Frame-Options');
            header('X-Frame-Options: SAMEORIGIN');
            return;
        }
    }
}

/**
 * Small touch-ups written by the agent (conception du panneau, § 10): one
 * Faaaster stylesheet, tracked by git with the site's files, loaded for every
 * visitor when it exists — after the theme, independent of it and of its
 * updates. The tag is the same for everyone: no effect on the caches.
 */
add_action('wp_enqueue_scripts', 'faaaster_annotate_retouches', 100);

function faaaster_annotate_retouches()
{
    $file = WP_CONTENT_DIR . '/faaaster/retouches.css';
    if (!is_file($file)) {
        return;
    }
    wp_enqueue_style(
        'faaaster-retouches',
        content_url('faaaster/retouches.css'),
        array(),
        (string) filemtime($file)
    );
}

/**
 * Faaaster's host: the API behind the REST proxy, and the agent's iframe.
 * Overridable for local/staging testing (e.g. a tunnel pointing at a local
 * Next): define('FAAASTER_API_HOST', 'https://local.faaaster.io') in
 * wp-config.php or manager.php. Defaults to production.
 */
function faaaster_annotate_host()
{
    if (file_exists('/app/.include/manager.php')) {
        include_once '/app/.include/manager.php';
    }
    return defined('FAAASTER_API_HOST') ? rtrim(FAAASTER_API_HOST, '/') : 'https://app.faaaster.io';
}

/**
 * REST proxy to the Faaaster API — unchanged routes from v1
 * (annotate/v1/annotations, annotate/v1/proxy, annotate/v1/users).
 */
function faaaster_annotate_api_base()
{
    $host = faaaster_annotate_host();
    if (!defined('APP_ID') || !defined('BRANCH') || !defined('WP_API_KEY')) {
        return null;
    }
    return $host . '/api/applications/' . APP_ID . '/instances/' . BRANCH . '/annotate';
}

/**
 * The page key a request names (?url=): the widget's PAGE_KEY, the page's
 * path with each "/" written "%%", sent without encoding.
 *
 * PHP decodes the query string and sanitize_text_field cleans the result:
 * every key stored so far was made that way, so it stays the key. But a path
 * segment that starts with two hex characters, the first one from 8 to f
 * (/about/, /cafe/, /faq/), decodes to invalid UTF-8, which the cleaning
 * empties: the page had no key and its notes were lost. Such a page takes the
 * raw key instead. A cleaned key never holds "%" and two hex digits (the
 * cleaning removes them) and the raw key does, so they never collide.
 * Next reproduces this function (relayPageKey, lib/services/agent/panel/
 * annotation.ts): change both together.
 */
function faaaster_annotate_page_key(WP_REST_Request $request)
{
    $key = sanitize_text_field($request->get_param('url'));
    if ($key !== '') {
        return $key;
    }
    $query = isset($_SERVER['QUERY_STRING']) ? (string) $_SERVER['QUERY_STRING'] : '';
    // the last one, as PHP reads it
    if (!preg_match_all('/(?:^|&)url=([^&]*)/', $query, $matches)) {
        return '';
    }
    $raw = end($matches[1]);
    if (!preg_match('/^[A-Za-z0-9%._~!$()*+,;=:@|-]{1,2000}$/', $raw) || !preg_match('/%[a-f0-9]{2}/i', $raw)) {
        return '';
    }
    return $raw;
}

function faaaster_annotate_fetch(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    // Site-wide listing (annotations of every page, each with its `url` key).
    // Upstream route to implement Next-side; status is propagated so the
    // widget can hide the feature while it doesn't exist (404).
    if ($request->get_param('scope') === 'site') {
        $response = wp_remote_get($base . '/all', array(
            'headers' => array(
                'Authorization' => 'Bearer ' . WP_API_KEY,
            ),
        ));
        if (is_wp_error($response)) {
            return new WP_Error('request_failed', 'API request failed', array('status' => 502));
        }
        nocache_headers();
        return new WP_REST_Response(
            json_decode(wp_remote_retrieve_body($response), true),
            wp_remote_retrieve_response_code($response) ?: 502
        );
    }

    // Page key (backend partitions on it), encoded so that Next reads it as is.
    $url = faaaster_annotate_page_key($request);

    $response = wp_remote_get($base . '?url=' . rawurlencode($url), array(
        'headers' => array(
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 500));
    }

    nocache_headers();
    return rest_ensure_response(json_decode(wp_remote_retrieve_body($response), true));
}

function faaaster_annotate_save(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    $url = faaaster_annotate_page_key($request);

    $response = wp_remote_post($base, array(
        'body' => json_encode(array(
            'url' => $url,
            'data' => $request->get_json_params(),
        )),
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 500));
    }

    nocache_headers();
    return rest_ensure_response(json_decode(wp_remote_retrieve_body($response), true));
}

/**
 * Unit operations: forward a single-annotation upsert/delete to the Faaaster
 * API. The upstream status code is propagated so the widget can detect an
 * API that doesn't support unit ops yet (404) and fall back to full saves.
 */
function faaaster_annotate_upsert(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    $response = wp_remote_post($base . '/annotation', array(
        'body' => json_encode(array(
            'url' => faaaster_annotate_page_key($request),
            'annotation' => $request->get_json_params(),
        )),
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 502));
    }

    nocache_headers();
    return new WP_REST_Response(
        json_decode(wp_remote_retrieve_body($response), true),
        wp_remote_retrieve_response_code($response) ?: 502
    );
}

function faaaster_annotate_remove(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    $response = wp_remote_request($base . '/annotation', array(
        'method' => 'DELETE',
        'body' => json_encode(array(
            'url' => faaaster_annotate_page_key($request),
            'id' => sanitize_text_field($request->get_param('id')),
        )),
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 502));
    }

    nocache_headers();
    return new WP_REST_Response(
        json_decode(wp_remote_retrieve_body($response), true),
        wp_remote_retrieve_response_code($response) ?: 502
    );
}

/**
 * File upload proxy (attachments & creation screenshots). The file is
 * validated locally (size, MIME) then streamed as a raw binary body to the
 * Faaaster API, which stores it in GCS and returns its URL:
 *   POST {api}/annotate/upload
 *   Headers: Content-Type, X-File-Name, X-Page-Url, Authorization
 *   Response: { url, name, type, size }
 * Until that route is implemented upstream, the propagated 404 makes the
 * widget hide the attachments UI and skip screenshots.
 */
function faaaster_annotate_upload(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    $files = $request->get_file_params();
    if (empty($files['file']) || !is_uploaded_file($files['file']['tmp_name'])) {
        return new WP_Error('no_file', 'No file provided', array('status' => 400));
    }
    $file = $files['file'];

    if ($file['size'] > 5 * 1024 * 1024) {
        return new WP_Error('too_large', 'File exceeds 5 MB', array('status' => 413));
    }

    $allowed = array(
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'application/pdf',
        'application/zip',
        'application/x-zip-compressed',
    );
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mime = finfo_file($finfo, $file['tmp_name']);
    finfo_close($finfo);
    if (!in_array($mime, $allowed, true)) {
        return new WP_Error('bad_type', 'File type not allowed', array('status' => 415));
    }

    $response = wp_remote_post($base . '/upload', array(
        'timeout' => 30,
        'body' => file_get_contents($file['tmp_name']),
        'headers' => array(
            'Content-Type' => $mime,
            'X-File-Name' => sanitize_file_name($file['name']),
            'X-Page-Url' => faaaster_annotate_page_key($request),
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 502));
    }

    nocache_headers();
    return new WP_REST_Response(
        json_decode(wp_remote_retrieve_body($response), true),
        wp_remote_retrieve_response_code($response) ?: 502
    );
}

function faaaster_annotate_users(WP_REST_Request $request)
{
    $base = faaaster_annotate_api_base();
    if (!$base) {
        return new WP_Error('not_configured', 'Faaaster API constants missing', array('status' => 500));
    }

    $response = wp_remote_post($base . '/users', array(
        'body' => json_encode(array(
            'data' => $request->get_json_params(),
        )),
        'headers' => array(
            'Content-Type' => 'application/json',
            'Authorization' => 'Bearer ' . WP_API_KEY,
        ),
    ));

    if (is_wp_error($response)) {
        return new WP_Error('request_failed', 'API request failed', array('status' => 500));
    }

    nocache_headers();
    return rest_ensure_response(json_decode(wp_remote_retrieve_body($response), true));
}

add_action('rest_api_init', function () {
    register_rest_route('annotate/v1', '/annotations/', array(
        'methods' => 'GET',
        'callback' => 'faaaster_annotate_fetch',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('annotate/v1', '/proxy/', array(
        'methods' => 'POST',
        'callback' => 'faaaster_annotate_save',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('annotate/v1', '/annotation/', array(
        array(
            'methods' => 'POST',
            'callback' => 'faaaster_annotate_upsert',
            'permission_callback' => '__return_true',
        ),
        array(
            'methods' => 'DELETE',
            'callback' => 'faaaster_annotate_remove',
            'permission_callback' => '__return_true',
        ),
    ));

    register_rest_route('annotate/v1', '/upload/', array(
        'methods' => 'POST',
        'callback' => 'faaaster_annotate_upload',
        'permission_callback' => '__return_true',
    ));

    register_rest_route('annotate/v1', '/users/', array(
        'methods' => 'POST',
        'callback' => 'faaaster_annotate_users',
        'permission_callback' => '__return_true',
    ));
});
