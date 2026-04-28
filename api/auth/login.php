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
// Sanitize email; password is verified verbatim against the stored hash.
$email = sanitize_input($data['email'] ?? '');
$password = $data['password'] ?? '';

if (!$email || !$password) {
    send_json(['error' => 'Please provide email and password.'], 400);
}

try {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password_hash'])) {
        // Default to 'user' role if column is missing (older DB schemas).
        $role = $user['role'] ?? 'user';

        $_SESSION['user_id']   = $user['id'];
        $_SESSION['email']     = $user['email'];
        $_SESSION['full_name'] = $user['full_name'];
        $_SESSION['role']      = $role;

        send_json([
            'id'        => $user['id'],
            'full_name' => $user['full_name'],
            'email'     => $user['email'],
            'role'      => $role
        ]);
    } else {
        send_json(['error' => 'Invalid credentials.'], 401);
    }
} catch (Exception $e) {
    send_json(['error' => 'Server error: ' . $e->getMessage()], 500);
}
