<?php
// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\backend\api\login.php
require_once '../config/db.php';

$input = json_decode(file_get_contents('php://input'), true);
$email = $input['email'] ?? '';
$password = $input['password'] ?? '';

if (!$email || !$password) {
    jsonResponse(['error' => 'Email and password are required.'], 400);
}

// For this project, we use the specified credentials
// email: admin@gmail.com, password: password123
if ($email === 'admin@gmail.com' && $password === 'password123') {
    // In a real app, generate a JWT or use sessions. 
    // Here we return a simple success status.
    jsonResponse(['message' => 'Login successful!', 'token' => 'mock-token-123']);
} else {
    jsonResponse(['error' => 'Invalid credentials.'], 401);
}
?>
