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
    $stmt = $pdo->prepare("SELECT * FROM cars WHERE id = ?");
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    if (!$existing) {
        send_json(['error' => 'Car not found.'], 404);
    }

    // Only update fields that were provided. Sanitize every string input.
    $fields = [];
    $params = [];

    foreach (['make', 'model', 'category', 'engine_specs', 'image_url'] as $field) {
        if (array_key_exists($field, $data)) {
            $fields[] = "$field = ?";
            $params[] = sanitize_input($data[$field]);
        }
    }

    if (array_key_exists('daily_rate', $data)) {
        if (!is_numeric($data['daily_rate']) || (float)$data['daily_rate'] <= 0) {
            send_json(['error' => 'daily_rate must be a positive number.'], 400);
        }
        $fields[] = "daily_rate = ?";
        $params[] = (float)$data['daily_rate'];
    }

    if (empty($fields)) {
        send_json(['error' => 'No fields to update.'], 400);
    }

    $params[] = $id;
    $sql = "UPDATE cars SET " . implode(', ', $fields) . " WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    $stmt = $pdo->prepare("SELECT * FROM cars WHERE id = ?");
    $stmt->execute([$id]);
    $updated = $stmt->fetch();

    send_json(['message' => 'Car updated successfully.', 'car' => $updated]);
} catch (Exception $e) {
    send_json(['error' => 'Server error: ' . $e->getMessage()], 500);
}
