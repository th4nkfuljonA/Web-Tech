<?php
session_start();
require_once dirname(__DIR__) . '/db_config.php';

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
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Authentication required']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true) ?? $_POST;
$car_id = $data['car_id'] ?? null;
$start_date = $data['start_date'] ?? '';
$end_date = $data['end_date'] ?? '';

// Basic validation
if (!$car_id || !$start_date || !$end_date) {
    http_response_code(400);
    echo json_encode(['error' => 'car_id, start_date, and end_date are required.']);
    exit;
}

// Check date logic
$start_ts = strtotime($start_date);
$end_ts = strtotime($end_date);
if (!$start_ts || !$end_ts || $start_ts >= $end_ts) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid dates. End date must be after start date.']);
    exit;
}

try {
    // Check if car exists and get price
    $stmt = $pdo->prepare("SELECT daily_rate FROM cars WHERE id = ?");
    $stmt->execute([$car_id]);
    $car = $stmt->fetch();

    if (!$car) {
        http_response_code(404);
        echo json_encode(['error' => 'Car not found.']);
        exit;
    }

    $daily_rate = (float)$car['daily_rate'];
    // Calculate days rented
    $datediff = $end_ts - $start_ts;
    $days = max(1, round($datediff / (60 * 60 * 24)));
    $total_price = $days * $daily_rate;

    $user_id = $_SESSION['user_id'];

    // Create rental record
    $insert_stmt = $pdo->prepare("INSERT INTO rentals (user_id, car_id, start_date, end_date, total_price) VALUES (?, ?, ?, ?, ?)");
    $insert_stmt->execute([$user_id, $car_id, date('Y-m-d', $start_ts), date('Y-m-d', $end_ts), $total_price]);

    $rental_id = $pdo->lastInsertId();

    http_response_code(201);
    echo json_encode([
        'message' => 'Rental created successfully.',
        'rental_id' => $rental_id,
        'total_price' => $total_price,
        'days_rented' => $days
    ]);
}
catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
}
?>