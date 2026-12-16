<?php
declare(strict_types=1);

/**
 * Contact Form Submission Handler
 * Receives POST submissions from contact.html and stores them in MySQL/MariaDB.
 */

// Database configuration (update these values or set environment variables for your server)
define('DB_HOST', getenv('SERVORA_DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('SERVORA_DB_PORT') ?: '3306');
define('DB_NAME', getenv('SERVORA_DB_NAME') ?: 'servora_db');
define('DB_USER', getenv('SERVORA_DB_USER') ?: 'root');
define('DB_PASS', getenv('SERVORA_DB_PASS') !== false ? getenv('SERVORA_DB_PASS') : '');
define('DB_CHARSET', 'utf8mb4');

/**
 * Redirect back to contact.html with status and message query parameters.
 */
function redirectWithStatus(bool $success, string $message): never
{
    $query = http_build_query([
        'status'  => $success ? 'success' : 'error',
        'message' => $message,
    ]);
    header('Location: contact.html?' . $query);
    exit;
}

/**
 * Connect to MySQL via PDO and ensure the contact_submissions table exists.
 */
function getDatabaseConnection(): PDO
{
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=%s',
        DB_HOST,
        DB_PORT,
        DB_NAME,
        DB_CHARSET
    );

    try {
        $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        // Error 1049: Unknown database — attempt to create it in local environments if permitted
        if ((int) ($e->errorInfo[1] ?? 0) !== 1049) {
            throw $e;
        }

        $serverDsn = sprintf('mysql:host=%s;port=%s;charset=%s', DB_HOST, DB_PORT, DB_CHARSET);
        $pdo = new PDO($serverDsn, DB_USER, DB_PASS, $options);
        $safeDbName = str_replace('`', '``', DB_NAME);
        $pdo->exec(
            "CREATE DATABASE IF NOT EXISTS `{$safeDbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
        );
        $pdo->exec("USE `{$safeDbName}`");
    }

    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS contact_submissions (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            first_name VARCHAR(100) NOT NULL,
            last_name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL,
            country_code VARCHAR(10) NOT NULL DEFAULT "+254",
            phone VARCHAR(30) DEFAULT NULL,
            message TEXT NOT NULL,
            submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci'
    );

    return $pdo;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: contact.html');
    exit;
}

$firstName   = trim((string) ($_POST['firstName'] ?? ''));
$lastName    = trim((string) ($_POST['lastName'] ?? ''));
$email       = trim((string) ($_POST['email'] ?? ''));
$countryCode = trim((string) ($_POST['countryCode'] ?? '+254'));
$phone       = trim((string) ($_POST['phone'] ?? ''));
$message     = trim((string) ($_POST['message'] ?? ''));

$errors = [];

if ($firstName === '' || mb_strlen($firstName) > 100) {
    $errors[] = 'Please enter a valid first name (1–100 characters).';
}
if ($lastName === '' || mb_strlen($lastName) > 100) {
    $errors[] = 'Please enter a valid last name (1–100 characters).';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 255) {
    $errors[] = 'Please enter a valid email address.';
}
if (!preg_match('/^\+\d{1,4}$/', $countryCode)) {
    $countryCode = '+254';
}
if ($phone !== '' && (!preg_match('/^[0-9\s\-()]{5,25}$/', $phone))) {
    $errors[] = 'Please enter a valid phone number.';
}
if ($message === '' || mb_strlen($message) > 5000) {
    $errors[] = 'Please enter a message (up to 5000 characters).';
}

if (!empty($errors)) {
    redirectWithStatus(false, implode(' ', $errors));
}

try {
    $pdo = getDatabaseConnection();

    $stmt = $pdo->prepare(
        'INSERT INTO contact_submissions (first_name, last_name, email, country_code, phone, message)
         VALUES (:first_name, :last_name, :email, :country_code, :phone, :message)'
    );

    $stmt->execute([
        ':first_name'   => $firstName,
        ':last_name'    => $lastName,
        ':email'        => $email,
        ':country_code' => $countryCode,
        ':phone'        => $phone !== '' ? $phone : null,
        ':message'      => $message,
    ]);

    redirectWithStatus(
        true,
        'Thank you, ' . $firstName . '. Your message has been received by Servora Technologies.'
    );
} catch (Throwable $e) {
    error_log('Servora contact form error: ' . $e->getMessage());
    redirectWithStatus(
        false,
        'We could not save your message right now. Please try again later or email servoratech@gmail.com.'
    );
}
