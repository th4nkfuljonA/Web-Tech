<?php
session_start();
require_once dirname(__DIR__) . '/db_config.php';
require_once dirname(__DIR__) . '/utils.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json(['error' => 'Method not allowed'], 405);
}

$data = json_decode(file_get_contents("php://input"), true) ?? $_POST;

$full_name = sanitize_input($data['full_name'] ?? '');
$email     = sanitize_input($data['email'] ?? '');
$password  = $data['password'] ?? '';

if (!$full_name || !$email || !$password) {
    send_json(['error' => 'Please fill in all fields.'], 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    send_json(['error' => 'Invalid email format.'], 400);
}

if (strlen($password) < 6) {
    send_json(['error' => 'Password must be at least 6 characters.'], 400);
}

try {
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        send_json(['error' => 'Email already registered.'], 409);
    }

    $password_hash = password_hash($password, PASSWORD_BCRYPT);

    // Public signups are always 'user' — admin accounts are seeded separately.
    $stmt = $pdo->prepare(
        "INSERT INTO users (full_name, email, password_hash, role)
         VALUES (?, ?, ?, 'user')"
    );
    $stmt->execute([$full_name, $email, $password_hash]);

    $user_id = $pdo->lastInsertId();

    $_SESSION['user_id']   = $user_id;
    $_SESSION['email']     = $email;
    $_SESSION['full_name'] = $full_name;
    $_SESSION['role']      = 'user';

    send_json([
        'id'        => $user_id,
        'full_name' => $full_name,
        'email'     => $email,
        'role'      => 'user'
    ], 201);
} catch (Exception $e) {
    send_json(['error' => 'Server error: ' . $e->getMessage()], 500);
}
