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

$make         = sanitize_input($data['make'] ?? '');
$model        = sanitize_input($data['model'] ?? '');
$category     = sanitize_input($data['category'] ?? '');
$engine_specs = sanitize_input($data['engine_specs'] ?? '');
$image_url    = sanitize_input($data['image_url'] ?? '');
$daily_rate   = $data['daily_rate'] ?? null;

if (!$make || !$model || !$category || !$engine_specs || !$image_url || $daily_rate === null) {
    send_json(['error' => 'All fields are required.'], 400);
}

if (!is_numeric($daily_rate) || (float)$daily_rate <= 0) {
    send_json(['error' => 'daily_rate must be a positive number.'], 400);
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO cars (make, model, category, daily_rate, engine_specs, image_url)
         VALUES (?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([$make, $model, $category, (float)$daily_rate, $engine_specs, $image_url]);

    $id = $pdo->lastInsertId();
    send_json([
        'id'           => (int)$id,
        'make'         => $make,
        'model'        => $model,
        'category'     => $category,
        'daily_rate'   => (float)$daily_rate,
        'engine_specs' => $engine_specs,
        'image_url'    => $image_url,
        'message'      => 'Car added successfully.'
    ], 201);
} catch (Exception $e) {
    send_json(['error' => 'Server error: ' . $e->getMessage()], 500);
}
