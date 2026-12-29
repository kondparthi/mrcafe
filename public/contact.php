<?php
// Mr. CAFE enquiry form handler (needs PHP hosting, e.g. Hostinger).

// ---- SETTINGS ----
$to   = 'franchise@mrcafe.in';        // enquiries are delivered here
$from = 'website@mrcafe.in';          // must be a mailbox on this website's own domain
// ------------------

header('Content-Type: application/json; charset=utf-8');

function finish(int $code, bool $ok): void {
    http_response_code($code);
    echo json_encode(['ok' => $ok]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') finish(405, false);
if (!empty($_POST['website'])) finish(200, true); // spam bot filled the hidden field

function field(string $key, int $max): string {
    $value = $_POST[$key] ?? '';
    return is_string($value) ? substr(trim($value), 0, $max) : '';
}
function oneLine(string $value): string {
    return trim(preg_replace('/[\r\n\t]+/', ' ', $value));
}

$name    = oneLine(field('name', 100));
$phone   = oneLine(field('phone', 20));
$email   = oneLine(field('email', 150));
$type    = oneLine(field('type', 60));
$message = field('message', 3000);

if ($name === '' || $message === '' || !preg_match('/^[0-9+\-\s]{10,16}$/', $phone)
    || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    finish(422, false);
}

$subject = '=?UTF-8?B?' . base64_encode("Website enquiry: $type - $name") . '?=';
$body    = "Name: $name\nPhone: $phone\nEmail: $email\nEnquiry about: $type\n\nMessage:\n$message\n";
$headers = "From: Mr. CAFE Website <$from>\r\nReply-To: $email\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8";

$sent = mail($to, $subject, $body, $headers, "-f$from");
finish($sent ? 200 : 500, $sent);
