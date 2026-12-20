
CREATE DATABASE IF NOT EXISTS riciklimi;

USE riciklimi;

-- 1. Tabela e perdoruesve
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    role ENUM('admin', 'worker', 'citizen') NOT NULL
);

-- 2. Tabela e pikave te grumbullimit
CREATE TABLE collection_points (
    point_id INT AUTO_INCREMENT PRIMARY KEY,
    point_name VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    opening_hours VARCHAR(50) NOT NULL
);

-- 3. Tabela e materialeve
CREATE TABLE materials (
    material_id INT AUTO_INCREMENT PRIMARY KEY,
    material_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    CHECK (material_name IN ('Plastikë', 'Letër', 'Qelq', 'Metal'))
);

-- 4. Tabela e dorezimeve
CREATE TABLE deliveries (
    delivery_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    point_id INT NOT NULL,
    delivery_date DATE NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (point_id) REFERENCES collection_points(point_id)
);

-- 5. Tabela ndermjetese
CREATE TABLE delivery_details (
    detail_id INT AUTO_INCREMENT PRIMARY KEY,
    delivery_id INT NOT NULL,
    material_id INT NOT NULL,
    quantity DECIMAL(10,2) NOT NULL CHECK (quantity > 0),

    FOREIGN KEY (delivery_id) REFERENCES deliveries(delivery_id),
    FOREIGN KEY (material_id) REFERENCES materials(material_id),

    UNIQUE (delivery_id, material_id)
);
