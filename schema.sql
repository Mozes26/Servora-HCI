-- Database schema for Servora Technologies Contact Form
CREATE DATABASE IF NOT EXISTS `servora_db`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE `servora_db`;

CREATE TABLE IF NOT EXISTS `contact_submissions` (
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
    `first_name` VARCHAR(100) NOT NULL,
    `last_name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `country_code` VARCHAR(10) NOT NULL DEFAULT '+254',
    `phone` VARCHAR(30) DEFAULT NULL,
    `message` TEXT NOT NULL,
    `submitted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
