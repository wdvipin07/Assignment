CREATE DATABASE fullstack_task;

USE fullstack_task;

CREATE TABLE auth_user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  password VARCHAR(255) NOT NULL
);

CREATE TABLE teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  university_name VARCHAR(150),
  gender ENUM('Male','Female'),
  year_joined YEAR,
  FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
);
