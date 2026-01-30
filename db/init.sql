CREATE TABLE IF NOT EXISTS docker_test_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert a sample entry
INSERT INTO docker_test_table (message) VALUES ('Hello from Docker!');
