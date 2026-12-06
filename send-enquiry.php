<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

function clean_header_value(string $val, int $maxLen = 160): string {
    $val = str_replace(["\r", "\n", "\0"], ' ', trim($val));
    return substr($val, 0, $maxLen);
}

function clean_body_value(string $val, int $maxLen = 2000): string {
    $val = str_replace("\0", '', trim($val));
    return substr($val, 0, $maxLen);
}

// Honeypot trap: silently accept bot posts without sending mail
$honey = trim((string)($_POST['_honey'] ?? ''));
if ($honey !== '') {
    echo json_encode(['success' => true, 'message' => 'Submitted']);
    exit;
}

$name  = clean_header_value((string)($_POST['Name'] ?? $_POST['name'] ?? ''), 120);
$email = clean_header_value((string)($_POST['Email'] ?? $_POST['email'] ?? ''), 160);
$phone = clean_header_value((string)($_POST['Phone'] ?? $_POST['phone'] ?? ''), 40);

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid Name, Email, and Phone number.']);
    exit;
}

$to        = 'quadbiotech@gmail.com';
$fromEmail = 'noreply@quadbiotech.com';
$rawSubj   = clean_header_value((string)($_POST['_subject'] ?? 'Website Enquiry — Quad Biotech'), 140);
$subject   = '[Quad Biotech] ' . ($rawSubj !== '' ? $rawSubj : 'New Website Enquiry');

$lines = [
    'New enquiry submitted on quadbiotech.com',
    '----------------------------------------',
];

foreach ($_POST as $key => $value) {
    $k = clean_header_value((string)$key, 60);
    if ($k === '' || $k[0] === '_' || is_array($value)) {
        continue;
    }
    $v = clean_body_value((string)$value, 2000);
    if ($v !== '') {
        $lines[] = $k . ': ' . $v;
    }
}

$lines[] = '----------------------------------------';
$lines[] = 'Submitted at (UTC): ' . gmdate('Y-m-d H:i:s');

$body = implode(PHP_EOL, $lines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Quad Biotech Website <' . $fromEmail . '>',
    'Reply-To: ' . $email,
    'X-Mailer: QuadBiotech-Contact/1.0',
];

$sent = @mail($to, $subject, $body, implode(PHP_EOL, $headers), '-f' . $fromEmail);
if (!$sent) {
    $sent = @mail($to, $subject, $body, implode(PHP_EOL, $headers));
}

if (!$sent) {
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Server mail transfer failed']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Enquiry emailed to quadbiotech@gmail.com']);
