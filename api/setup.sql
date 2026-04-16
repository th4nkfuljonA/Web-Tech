CREATE DATABASE IF NOT EXISTS luxexotic;
USE luxexotic;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    make VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    category VARCHAR(50) NOT NULL,
    daily_rate DECIMAL(10, 2) NOT NULL,
    engine_specs VARCHAR(255) NOT NULL,
    image_url VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS rentals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    car_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
);

-- Seed Initial Inventory
INSERT INTO cars (make, model, category, daily_rate, engine_specs, image_url) VALUES 
('Lamborghini', 'Huracán EVO', 'Supercar', 1200.00, '631 HP | V10 Engine', 'Lamborghini Huracán EVO.jpg'),
('Rolls-Royce', 'Cullinan', 'Ultra-Luxury SUV', 2000.00, 'Twin-Turbo V12 | "Magic Carpet" Ride', 'Rolls-Royce Cullinan.jpg'),
('Porsche', '911 Turbo S', 'Performance', 850.00, '640 HP | 0-60 in 2.6s', 'Porsche 911 Turbo S.jpg'),
('Mercedes-Benz', 'G63 AMG', 'Luxury SUV', 950.00, '577 HP | Iconic Boxy Design', 'Mercedes-Benz G63 AMG.jpg'),
('Ferrari', 'F8 Tributo', 'Exotic', 1300.00, '710 HP | Mid-Rear Engine V8', 'Ferrari F8 Tributo.jpg');
