<?php
/**
 * Shared utilities for the Exotic Rentals API.
 *
 * - sanitize_input(): trims and HTML-escapes a single value (XSS hardening).
 * - sanitize_array(): same, applied recursively to every value in an array.
 * - require_admin(): aborts the request with 401/403 unless the current
 *   session belongs to an authenticated admin user.
 * - send_json(): convenience wrapper that emits a JSON response with the
 *   given HTTP status code.
 */

if (!function_exists('sanitize_input')) {
    function sanitize_input($value) {
        if (!is_string($value)) {
            return $value;
        }
        return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
    }
}

if (!function_exists('sanitize_array')) {
    function sanitize_array(array $data): array {
        $clean = [];
        foreach ($data as $key => $value) {
            if (is_array($value)) {
                $clean[$key] = sanitize_array($value);
            } else {
                $clean[$key] = sanitize_input($value);
            }
        }
        return $clean;
    }
}

if (!function_exists('send_json')) {
    function send_json($payload, int $status = 200): void {
        http_response_code($status);
        echo json_encode($payload);
        exit;
    }
}

if (!function_exists('require_admin')) {
    function require_admin(): void {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        if (!isset($_SESSION['user_id'])) {
            send_json(['error' => 'Authentication required.'], 401);
        }
        if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
            send_json(['error' => 'Forbidden: admin privileges required.'], 403);
        }
    }
}
