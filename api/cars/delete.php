<?php
session_start();
require_once dirname(__DIR__) . '/db_config.php';
require_once dirname(__DIR__) . '/utils.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json(['error' => 'Method not allowed'], 405);
}

require_admin();

$data = json_decode(file_get_contents("php://input"), true) ?? $_POST;
$id = isset($data['id']) ? (int)$data['id'] : 0;

if ($id <= 0) {
    send_json(['error' => 'Valid car id is required.'], 400);
}

try {
    $stmt = $pdo->prepare("SELECT id FROM cars WHERE id = ?");
    $stmt->execute([$id]);
    if (!$stmt->fetch()) {
        send_json(['error' => 'Car not found.'], 404);
    }

    $stmt = $pdo->prepare("DELETE FROM cars WHERE id = ?");
    $stmt->execute([$id]);

    send_json(['message' => 'Car deleted successfully.', 'id' => $id]);
} catch (Exception $e) {
    send_json(['error' => 'Server error: ' . $e->getMessage()], 500);
}
