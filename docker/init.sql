-- Create database if not exists
CREATE DATABASE IF NOT EXISTS clubsnow;
USE clubsnow;

-- Grant permissions
GRANT ALL PRIVILEGES ON clubsnow.* TO 'root'@'%';
FLUSH PRIVILEGES;
