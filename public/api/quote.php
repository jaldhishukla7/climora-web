<?php
/**
 * Climora Engimech LLC — quotation request endpoint.
 * Adapted from Airsol-HVAC-Web-V1's public/api/quote.php pattern.
 *
 * POST JSON and receive JSON:
 *   { "ok": true,  "reference": "CLM-20261220-7K2Q" }
 *   { "ok": false, "error": "...", "fieldErrors": { "phone": "..." } }
 *
 * No .env file or secrets live in this file. Private data (rate-limit
 * counters, the submissions log, and optional Resend config) is stored
 * OUTSIDE public_html:
 *   public_html/api/quote.php  ->  ../../climora-private/
 *
 * Email: if climora-private/quote-config.php exists and returns a
 * 'resend_api_key', mail goes through Resend. Otherwise it uses the
 * host's built-in PHP mail().
 *
 * Works on PHP 7.4+ and PHP 8.x.
 */

declare(strict_types=1);

date_default_timezone_set('America/New_York');

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

const SITE_EMAIL         = 'sales@climoraengimech.com';
const SITE_PHONE_DISPLAY = '+1 224 806 7241';
const COMPANY_NAME       = 'Climora Engimech LLC';
const DEFAULT_FROM       = 'Climora Website <website@climoraengimech.com>';
const RATE_LIMIT         = 5;          // requests ...
const RATE_WINDOW_SEC    = 10 * 60;    // ... per 10 minutes per IP
const MAX_BODY_BYTES     = 64 * 1024;

$PRIVATE_DIR = dirname(__DIR__, 2) . '/climora-private';

/* ------------------------------------------------------------------ */
/* Response & string helpers                                           */
/* ------------------------------------------------------------------ */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

function respond(array $body, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function make_reference(): string
{
    $chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $suffix = '';
    for ($i = 0; $i < 4; $i++) {
        try {
            $idx = random_int(0, 35);
        } catch (Throwable $e) {
            $idx = mt_rand(0, 35);
        }
        $suffix .= $chars[$idx];
    }
    return 'CLM-' . date('Ymd') . '-' . $suffix;
}

function js_trim(string $s): string
{
    $clean = str_replace("\0", '', $s);
    $trimmed = preg_replace(
        '/^[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+|[\s\x{00A0}\x{FEFF}\x{2000}-\x{200A}\x{2028}\x{2029}\x{202F}\x{205F}\x{3000}]+$/u',
        '',
        $clean
    );
    return is_string($trimmed) ? $trimmed : trim($clean);
}

function js_len(string $s): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($s, 'UTF-8');
    }
    return strlen($s);
}

function one_line(string $s): string
{
    $clean = preg_replace('/[\r\n\t\0]+/', ' ', $s);
    return trim(is_string($clean) ? $clean : $s);
}

function is_list_array(array $arr): bool
{
    if (function_exists('array_is_list')) {
        return array_is_list($arr);
    }
    $i = 0;
    foreach ($arr as $k => $unused) {
        if ($k !== $i) {
            return false;
        }
        $i++;
    }
    return true;
}

/* ------------------------------------------------------------------ */
/* Request checks                                                      */
/* ------------------------------------------------------------------ */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(['ok' => false, 'error' => 'Method not allowed.'], 405);
}

// Only accept submissions from this site's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $hostHeader = (string) ($_SERVER['HTTP_HOST'] ?? '');
    $host = strtolower((string) preg_replace('/:\d+$/', '', $hostHeader));
    if ($originHost === '' || $originHost !== $host) {
        respond(['ok' => false, 'error' => 'Request not allowed.'], 403);
    }
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$input = [];

if (stripos($contentType, 'application/json') !== false) {
    $raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
        respond(['ok' => false, 'error' => 'Request too large.'], 413);
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || (is_list_array($decoded) && $decoded !== [])) {
        respond(['ok' => false, 'error' => 'Invalid request.'], 400);
    }
    $input = $decoded;
} else {
    $input = $_POST;
}

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

$errors = [];
$data = [];

$readStr = static function (string $key, bool $required) use ($input, &$errors): ?string {
    if (!array_key_exists($key, $input) || ($input[$key] === null && !$required)) {
        if ($required) {
            $errors[$key] = $errors[$key] ?? 'This field is required.';
        }
        return null;
    }
    $v = $input[$key];
    if (!is_string($v)) {
        $errors[$key] = $errors[$key] ?? 'Invalid value.';
        return null;
    }
    return $v;
};

// Honeypot: hidden from people, often filled by bots. Pretend success.
$botField = $readStr('bot-field', false);
if ($botField === null) {
    $botField = $readStr('botField', false);
}
if ($botField !== null && js_trim($botField) !== '') {
    respond(['ok' => true, 'reference' => make_reference()]);
}

// name: required, 2–200 chars
$v = $readStr('name', true);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) < 2) {
        $errors['name'] = 'Please enter your name.';
    } elseif (js_len($v) > 200) {
        $errors['name'] = 'Name must be 200 characters or fewer.';
    }
    $data['name'] = $v;
}

// company: optional, max 200 chars
$v = $readStr('company', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 200) {
        $errors['company'] = 'Company name must be 200 characters or fewer.';
    }
    $data['company'] = $v;
}

// email: optional, valid format, max 254 chars
$v = $readStr('email', false);
if ($v !== null) {
    $v = js_trim($v);
    if ($v !== '') {
        if (js_len($v) > 254 || filter_var($v, FILTER_VALIDATE_EMAIL) === false) {
            $errors['email'] = 'Please enter a valid email address.';
        }
    }
    $data['email'] = $v;
}

// phoneCountryCode: optional, max 20 chars
$v = $readStr('phoneCountryCode', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 20) {
        $errors['phoneCountryCode'] = 'Invalid country dial code.';
    }
    $data['phoneCountryCode'] = $v;
}

// phone: required, at least 5 digits, max 50 chars
$v = $readStr('phone', true);
if ($v !== null) {
    $v = js_trim($v);
    $digits = (string) preg_replace('/\D+/', '', $v);
    if ($v === '' || strlen($digits) < 5) {
        $errors['phone'] = 'Please enter a valid phone number.';
    } elseif (js_len($v) > 50) {
        $errors['phone'] = 'Phone number must be 50 characters or fewer.';
    }
    $data['phone'] = $v;
}

// projectCountry: optional, max 100 chars
$v = $readStr('projectCountry', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 100) {
        $errors['projectCountry'] = 'Project country must be 100 characters or fewer.';
    }
    $data['projectCountry'] = $v;
}

// projectLocation: optional, max 200 chars
$v = $readStr('projectLocation', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 200) {
        $errors['projectLocation'] = 'Project city/state must be 200 characters or fewer.';
    }
    $data['projectLocation'] = $v;
}

// topic: required, max 200 chars
$v = $readStr('topic', true);
if ($v !== null) {
    $v = js_trim($v);
    if ($v === '') {
        $errors['topic'] = 'Please select a topic.';
    } elseif (js_len($v) > 200) {
        $errors['topic'] = 'Topic must be 200 characters or fewer.';
    }
    $data['topic'] = $v;
}

// airflowValue: optional, max 50 chars
$v = $readStr('airflowValue', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 50) {
        $errors['airflowValue'] = 'Airflow value must be 50 characters or fewer.';
    }
    $data['airflowValue'] = $v;
}

// airflowUnit: optional, CFM or m³/h
$v = $readStr('airflowUnit', false);
$unit = $v !== null ? js_trim($v) : 'CFM';
$data['airflowUnit'] = ($unit === 'm³/h') ? 'm³/h' : 'CFM';

// message: optional, max 5000 chars
$v = $readStr('message', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) > 5000) {
        $errors['message'] = 'Message must be 5000 characters or fewer.';
    }
    $data['message'] = $v;
}

// source: optional page path, max 200 chars
$v = $readStr('source', false);
if ($v !== null) {
    $v = js_trim($v);
    if (js_len($v) <= 200) {
        $data['source'] = $v;
    }
}

if ($errors !== []) {
    $first = reset($errors);
    respond([
        'ok' => false,
        'error' => is_string($first) ? $first : 'Some fields need attention.',
        'fieldErrors' => $errors,
    ], 422);
}

/* ------------------------------------------------------------------ */
/* Private storage (outside public_html)                               */
/* ------------------------------------------------------------------ */

function private_dir(string $dir): ?string
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
        return null;
    }
    $ht = $dir . '/.htaccess';
    if (!is_file($ht)) {
        @file_put_contents($ht, "Require all denied\n");
    }
    return is_writable($dir) ? $dir : null;
}

$store = private_dir($PRIVATE_DIR);

/* ------------------------------------------------------------------ */
/* Rate limit: 5 requests per 10 minutes per IP (sliding window)       */
/* ------------------------------------------------------------------ */

function rate_limit(string $dir, string $key, int $limit, int $windowSec): array
{
    $file = $dir . '/ratelimit.json';
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        return ['allowed' => true, 'retryAfterSec' => 0]; // fail open
    }
    flock($fh, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($fh), true);
    if (!is_array($hits)) {
        $hits = [];
    }

    $now = microtime(true);
    foreach ($hits as $k => $times) {
        $filtered = [];
        foreach ((array) $times as $t) {
            if (is_numeric($t) && ($now - (float) $t) < $windowSec) {
                $filtered[] = (float) $t;
            }
        }
        if ($filtered === []) {
            unset($hits[$k]);
        } else {
            $hits[$k] = $filtered;
        }
    }

    $recent = $hits[$key] ?? [];
    if (count($recent) >= $limit) {
        $result = ['allowed' => false, 'retryAfterSec' => (int) ceil($windowSec - ($now - $recent[0]))];
    } else {
        $recent[] = $now;
        $hits[$key] = $recent;
        $result = ['allowed' => true, 'retryAfterSec' => 0];
    }

    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, (string) json_encode($hits));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    return $result;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$limit = rate_limit($store ?? sys_get_temp_dir(), 'quote:' . hash('sha256', $ip), RATE_LIMIT, RATE_WINDOW_SEC);
if (!$limit['allowed']) {
    $minutes = max(1, (int) ceil($limit['retryAfterSec'] / 60));
    respond([
        'ok' => false,
        'error' => "Too many requests from this connection. Try again in {$minutes} minutes, or call " . SITE_PHONE_DISPLAY . '.',
    ], 429);
}

/* ------------------------------------------------------------------ */
/* Email sending (built-in mail() by default; optional Resend config)  */
/* ------------------------------------------------------------------ */

$config = [];
if ($store !== null && is_readable($store . '/quote-config.php')) {
    $loaded = include $store . '/quote-config.php';
    if (is_array($loaded)) {
        $config = $loaded;
    }
}

$reference = make_reference();
$q = $data + [
    'company' => '',
    'email' => '',
    'phoneCountryCode' => '',
    'projectCountry' => '',
    'projectLocation' => '',
    'airflowValue' => '',
    'airflowUnit' => 'CFM',
    'message' => '',
    'source' => '',
];

$fullPhone = trim($q['phoneCountryCode'] . ' ' . $q['phone']);
$airflow = $q['airflowValue'] !== '' ? $q['airflowValue'] . ' ' . $q['airflowUnit'] : '-';
$locationParts = array_filter([$q['projectLocation'], $q['projectCountry']], static function (string $s): bool {
    return $s !== '';
});
$location = $locationParts !== [] ? implode(', ', $locationParts) : '-';

$rows = [
    ['Reference', $reference],
    ['Name', $q['name']],
    ['Company', $q['company'] !== '' ? $q['company'] : '-'],
    ['Email', $q['email'] !== '' ? $q['email'] : '-'],
    ['Phone', $fullPhone],
    ['Project location', $location],
    ['Topic', $q['topic']],
    ['Required airflow', $airflow],
    ['Sent from', $q['source'] !== '' ? $q['source'] : '-'],
    ['Message', $q['message'] !== '' ? $q['message'] : '-'],
];

$esc = static function (string $s): string {
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
};

$textLines = ['New quotation request — ' . COMPANY_NAME, ''];
foreach ($rows as $row) {
    $textLines[] = $row[0] . ': ' . $row[1];
}
$text = implode("\r\n", $textLines);

$htmlRows = '';
foreach ($rows as $row) {
    $htmlRows .= '<tr>'
        . '<td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#1a1b4b;font-weight:600;width:170px;vertical-align:top;">'
        . $esc($row[0])
        . '</td>'
        . '<td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap;vertical-align:top;">'
        . $esc((string) $row[1])
        . '</td>'
        . '</tr>';
}

$html = '<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">'
    . '<div style="background:#2B2D8E;color:#ffffff;padding:20px 24px;">'
    . '<h2 style="margin:0;font-size:20px;">New quotation request ' . $esc($reference) . '</h2>'
    . '<p style="margin:6px 0 0;font-size:13px;color:#2ECC9A;font-weight:600;">' . $esc(COMPANY_NAME) . '</p>'
    . '</div>'
    . '<table cellpadding="6" style="width:100%;font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse;background:#ffffff;">'
    . $htmlRows
    . '</table>'
    . '</div>';

$subject = one_line("Quotation request {$reference}: {$q['name']}" . ($q['company'] !== '' ? " ({$q['company']})" : ''));
$from    = one_line((string) ($config['from'] ?? DEFAULT_FROM));
$to      = one_line((string) ($config['to'] ?? SITE_EMAIL));
$replyTo = $q['email'] !== '' ? one_line($q['email']) : $to;

function send_via_resend(string $apiKey, array $payload): void
{
    $json = (string) json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    $headers = ['Authorization: Bearer ' . $apiKey, 'Content-Type: application/json'];

    if (function_exists('curl_init')) {
        $ch = curl_init('https://api.resend.com/emails');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $json,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 15,
        ]);
        $body = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        if ($body === false) {
            throw new RuntimeException("Resend error: {$err}");
        }
    } else {
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => implode("\r\n", $headers),
                'content' => $json,
                'timeout' => 15,
                'ignore_errors' => true,
            ],
        ]);
        $body = @file_get_contents('https://api.resend.com/emails', false, $ctx);
        $status = 0;
        foreach ($http_response_header ?? [] as $h) {
            if (preg_match('#^HTTP/\S+\s+(\d{3})#', $h, $m)) {
                $status = (int) $m[1];
            }
        }
        if ($body === false) {
            throw new RuntimeException('Resend error: request failed');
        }
    }
    if ($status < 200 || $status >= 300) {
        $decoded = json_decode((string) $body, true);
        $msg = is_array($decoded) && isset($decoded['message']) ? (string) $decoded['message'] : "HTTP {$status}";
        throw new RuntimeException('Resend error: ' . $msg);
    }
}

function send_via_mail(string $from, string $to, string $replyTo, string $subject, string $text, string $html): void
{
    $boundary = 'b' . bin2hex(random_bytes(12));
    $headers = [
        'From: ' . $from,
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
        'X-Mailer: Climora-Website',
    ];
    $body = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text))
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html))
        . "--{$boundary}--\r\n";
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    // Envelope sender = the From address, which helps SPF alignment on shared hosts.
    $params = '';
    if (preg_match('/<?([^<>\s]+@[^<>\s]+)>?\s*$/', $from, $m)) {
        $params = '-f' . $m[1];
    }
    $sent = $params !== ''
        ? @mail($to, $encodedSubject, $body, implode("\r\n", $headers), $params)
        : @mail($to, $encodedSubject, $body, implode("\r\n", $headers));

    if (!$sent && $params !== '') {
        // Fallback if the host disallows the 5th envelope-sender parameter.
        $sent = @mail($to, $encodedSubject, $body, implode("\r\n", $headers));
    }
    if (!$sent) {
        throw new RuntimeException('mail() returned false');
    }
}

/* ------------------------------------------------------------------ */
/* Submissions log (JSON Lines, outside public_html)                   */
/* ------------------------------------------------------------------ */

function save_quote(?string $dir, array $record): void
{
    if ($dir === null) {
        return;
    }
    @file_put_contents(
        $dir . '/quotes.jsonl',
        json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n",
        FILE_APPEND | LOCK_EX
    );
}

$record = $data + [
    'reference' => $reference,
    'receivedAt' => (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d\TH:i:s.v\Z'),
];

try {
    $apiKey = (string) ($config['resend_api_key'] ?? '');
    if ($apiKey !== '') {
        send_via_resend($apiKey, [
            'from' => $from,
            'to' => [$to],
            'reply_to' => $replyTo,
            'subject' => $subject,
            'text' => $text,
            'html' => $html,
        ]);
    } else {
        send_via_mail($from, $to, $replyTo, $subject, $text, $html);
    }
} catch (Throwable $e) {
    error_log('[quote] email failed: ' . $e->getMessage());
    save_quote($store, $record + ['emailed' => false]);
    respond([
        'ok' => false,
        'error' => 'Your request could not be emailed. Please email ' . SITE_EMAIL . ' or call ' . SITE_PHONE_DISPLAY . '.',
    ], 502);
}

save_quote($store, $record + ['emailed' => true]);
respond(['ok' => true, 'reference' => $reference]);
