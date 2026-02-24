<?php
// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\backend\api\contact.php
require_once '../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    // Save contact message
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = filter_var($input['name'] ?? '', FILTER_SANITIZE_STRING);
    $email = filter_var($input['email'] ?? '', FILTER_VALIDATE_EMAIL);
    $message = filter_var($input['message'] ?? '', FILTER_SANITIZE_STRING);

    if (!$name || !$email || !$message) {
        jsonResponse(['error' => 'All fields are required and email must be valid.'], 400);
    }

    $stmt = $pdo->prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)");
    if ($stmt->execute([$name, $email, $message])) {
        jsonResponse(['message' => 'Message sent successfully!']);
    } else {
        jsonResponse(['error' => 'Failed to save message.'], 500);
    }
} elseif ($method === 'GET') {
    // Admin check: fetch messages (basic auth check should be here in real app)
    // For now, we return all messages
    $stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
    $contacts = $stmt->fetchAll();
    jsonResponse($contacts);
} else {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}
?>
