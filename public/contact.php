<?php
/**
 * Zarsa contact form handler.
 * Works on shared hosting with PHP 7.4+ and mail(). No external services.
 *
 * After choosing the final domain, set $config['to'] to the real inbox.
 * Keep this file outside the git history only if it contains private data;
 * the default address below is a placeholder.
 */
declare(strict_types=1);

$config = [
    'to' => 'info@zarsa-agri.com',
    'subject_prefix' => 'Zarsa website | ',
    'min_seconds_between_submissions' => 45,
    // Deployment sub-path, e.g. '/Site-Dozabane-keshavarzi' on GitHub Pages.
    'base' => rtrim((string) getenv('ZARSA_BASE'), '/'),
];

function zarsa_clean(string $value, int $max): string
{
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    $value = trim($value);
    return mb_substr($value, 0, $max, 'UTF-8');
}

function zarsa_redirect(string $target): void
{
    header('Location: ' . $target, true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method Not Allowed');
}

$lang = (($_POST['lang'] ?? 'fa') === 'en') ? 'en' : 'fa';

$return = is_string($_POST['return'] ?? null) ? $_POST['return'] : '';
if (!preg_match('#^' . preg_quote($config['base'], '#') . '/(fa|en)/contact/?$#', $return)) {
    $return = $config['base'] . '/' . $lang . '/contact/';
}
$return = rtrim($return, '/') . '/';
$okUrl = $return . '?sent=1#form';
$errorUrl = $return . '?error=1#form';

// Honeypot: bots fill the hidden field. Pretend success, send nothing.
if (!empty($_POST['website'])) {
    zarsa_redirect($okUrl);
}

// Simple per-IP throttle.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$throttleFile = sys_get_temp_dir() . '/zarsa-contact-' . hash('sha256', $ip) . '.txt';
if (is_file($throttleFile) && (time() - (int) filemtime($throttleFile)) < (int) $config['min_seconds_between_submissions']) {
    zarsa_redirect($errorUrl);
}
@touch($throttleFile);

$name = zarsa_clean((string) ($_POST['name'] ?? ''), 120);
$phone = zarsa_clean((string) ($_POST['phone'] ?? ''), 40);
$email = zarsa_clean((string) ($_POST['email'] ?? ''), 160);
$subject = zarsa_clean((string) ($_POST['subject'] ?? ''), 120);
$message = zarsa_clean((string) ($_POST['message'] ?? ''), 4000);

$allowedSubjects = [
    'مشاوره خرید ابزار',
    'درخواست لیست قیمت',
    'درخواست نمایندگی',
    'خدمات پس از فروش',
    'سایر',
    'Buying advice',
    'Price list request',
    'Dealership request',
    'After-sales service',
    'Other',
];

if ($name === '' || mb_strlen($name, 'UTF-8') < 2) {
    zarsa_redirect($errorUrl);
}
if (preg_match_all('/\d/', $phone) < 7 || preg_match('/[^0-9+\-()\s]/', $phone)) {
    zarsa_redirect($errorUrl);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    zarsa_redirect($errorUrl);
}
if (!in_array($subject, $allowedSubjects, true)) {
    $subject = $lang === 'fa' ? 'سایر' : 'Other';
}
if ($message === '' || mb_strlen($message, 'UTF-8') < 10) {
    zarsa_redirect($errorUrl);
}

$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$host = preg_replace('/[^a-zA-Z0-9.\-:]/', '', $host);
$fromAddress = 'no-reply@' . preg_replace('/:\d+$/', '', $host);

$subjectLine = $config['subject_prefix'] . $subject;
$encodedSubject = '=?UTF-8?B?' . base64_encode($subjectLine) . '?=';

$body = implode("\n", [
    'New message from the Zarsa website',
    '----------------------------------------',
    'Name:    ' . $name,
    'Phone:   ' . $phone,
    'Email:   ' . ($email !== '' ? $email : '-'),
    'Subject: ' . $subject,
    'Language: ' . $lang,
    'Page:    ' . $return,
    'IP:      ' . $ip,
    'Time:    ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '----------------------------------------',
    $message,
]);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: Zarsa Website <' . $fromAddress . '>',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $email;
}

$sent = @mail(
    $config['to'],
    $encodedSubject,
    $body,
    implode("\r\n", $headers),
    '-f' . $fromAddress
);

if (!$sent) {
    @unlink($throttleFile);
    zarsa_redirect($errorUrl);
}

zarsa_redirect($okUrl);
