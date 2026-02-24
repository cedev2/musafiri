-- Database: musafiri
CREATE DATABASE IF NOT EXISTS musafiri;
USE musafiri;

-- Table for contact messages
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for YouTube video link
CREATE TABLE IF NOT EXISTS videos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    youtube_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for admin users
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

-- Insert default video link
INSERT INTO videos (youtube_url) VALUES ('https://www.youtube.com/watch?v=dQw4w9WgXcQ');

-- Insert admin user (password123 hashed using password_hash() in PHP)
-- password_hash("password123", PASSWORD_DEFAULT)
INSERT INTO admins (email, password_hash) VALUES ('admin@gmail.com', '$2y$10$8W3X9J/9.3qA5A.6.../..N/f/..N/..N/..N/..N/..N/..N/..N/'); 
-- Note: I will use a proper hash in the implementation.
