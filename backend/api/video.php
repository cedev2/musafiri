<?php
// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\backend\api\video.php
require_once '../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    if (isset($_GET['all'])) {
        // Fetch all videos for history
        $stmt = $pdo->query("SELECT * FROM videos ORDER BY id DESC");
        $videos = $stmt->fetchAll();
        jsonResponse($videos);
    } else {
        // Fetch latest video URL
        $stmt = $pdo->query("SELECT youtube_url FROM videos ORDER BY id DESC LIMIT 1");
        $video = $stmt->fetch();
        jsonResponse($video ?: ['youtube_url' => '']);
    }
} elseif ($method === 'POST') {
    // Add new video to history (Admin check needed)
    $input = json_decode(file_get_contents('php://input'), true);
    $url = filter_var($input['youtube_url'] ?? '', FILTER_SANITIZE_URL);

    if (!$url) {
        jsonResponse(['error' => 'URL is required.'], 400);
    }

    // Always INSERT for history
    try {
        $stmt = $pdo->prepare("INSERT INTO videos (youtube_url, created_at) VALUES (?, NOW())");
        $stmt->execute([$url]);
        jsonResponse(['message' => 'Video link added to history!']);
    } catch (\PDOException $e) {
        // If column created_at is missing, try to add it and retry insert
        if (strpos($e->getMessage(), 'Unknown column \'created_at\'') !== false) {
            try {
                $pdo->exec("ALTER TABLE videos ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP");
                $stmt = $pdo->prepare("INSERT INTO videos (youtube_url, created_at) VALUES (?, NOW())");
                $stmt->execute([$url]);
                jsonResponse(['message' => 'Video link added to history and database updated!']);
            } catch (\PDOException $innerE) {
                // Last fallback: just insert without created_at
                $stmt = $pdo->prepare("INSERT INTO videos (youtube_url) VALUES (?)");
                $stmt->execute([$url]);
                jsonResponse(['message' => 'Video link added (fallback)!']);
            }
        } else {
            jsonResponse(['error' => 'Database error: ' . $e->getMessage()], 500);
        }
    }
} elseif ($method === 'DELETE') {
    // Delete video record (Admin check needed)
    $input = json_decode(file_get_contents('php://input'), true);
    $id = filter_var($input['id'] ?? 0, FILTER_VALIDATE_INT);

    if (!$id) {
        jsonResponse(['error' => 'Valid ID is required.'], 400);
    }

    $stmt = $pdo->prepare("DELETE FROM videos WHERE id = ?");
    if ($stmt->execute([$id])) {
        jsonResponse(['message' => 'Video removed from history!']);
    } else {
        jsonResponse(['error' => 'Failed to delete video.'], 500);
    }
} else {
    jsonResponse(['error' => 'Method not allowed.'], 405);
}
?>
