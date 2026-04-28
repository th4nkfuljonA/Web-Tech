<?php
/**
 * One-time admin seeder.
 * Visit this page in the browser ONCE after running setup.sql to create the
 * default admin account. Running it again is safe (it will report the admin
 * already exists). Delete or restrict this file in production.
 */

require_once __DIR__ . '/db_config.php';

header('Content-Type: text/plain; charset=utf-8');

$adminEmail = 'admin@arangeexotics.com';
$adminName  = 'A-Range Admin';
$adminPass  = 'admin123';

try {
    $stmt = $pdo->prepare("SELECT id, role FROM users WHERE email = ?");
    $stmt->execute([$adminEmail]);
    $existing = $stmt->fetch();

    if ($existing) {
        if ($existing['role'] !== 'admin') {
            $upd = $pdo->prepare("UPDATE users SET role = 'admin' WHERE id = ?");
            $upd->execute([$existing['id']]);
            echo "OK: Existing user '$adminEmail' has been promoted to admin.\n";
        } else {
            echo "OK: Admin user '$adminEmail' already exists. Nothing to do.\n";
        }
    } else {
        $hash = password_hash($adminPass, PASSWORD_BCRYPT);
        $ins = $pdo->prepare(
            "INSERT INTO users (full_name, email, password_hash, role)
             VALUES (?, ?, ?, 'admin')"
        );
        $ins->execute([$adminName, $adminEmail, $hash]);
        echo "OK: Admin user created.\n";
        echo "    Email:    $adminEmail\n";
        echo "    Password: $adminPass\n";
        echo "    Please change this password after first login.\n";
    }
} catch (Exception $e) {
    http_response_code(500);
    echo "ERROR: " . $e->getMessage() . "\n";
}
