-- Sigorta Acente Uygulaması - MySQL Veritabanı Şeması
-- Araç Sigortası Odaklı Modüler Yapı

-- Veritabanı oluştur
CREATE DATABASE IF NOT EXISTS sigorta_acente_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sigorta_acente_db;

-- Kullanıcılar tablosu (Acente personeli)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('admin', 'agent', 'manager') DEFAULT 'agent',
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Müşteriler tablosu
CREATE TABLE customers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_type ENUM('individual', 'corporate') NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    company_name VARCHAR(100),
    tc_no VARCHAR(11) UNIQUE,
    tax_no VARCHAR(20),
    email VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    city VARCHAR(50),
    district VARCHAR(50),
    postal_code VARCHAR(10),
    birth_date DATE,
    gender ENUM('male', 'female'),
    occupation VARCHAR(100),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_tc_no (tc_no),
    INDEX idx_phone (phone),
    INDEX idx_email (email)
);

-- Araçlar tablosu
CREATE TABLE vehicles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    plate_number VARCHAR(20) UNIQUE NOT NULL,
    chassis_number VARCHAR(50) UNIQUE NOT NULL,
    brand VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    engine_capacity DECIMAL(3,1),
    fuel_type ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'lpg') NOT NULL,
    vehicle_type ENUM('car', 'motorcycle', 'truck', 'bus', 'van') DEFAULT 'car',
    color VARCHAR(30),
    market_value DECIMAL(12,2),
    usage_purpose ENUM('private', 'commercial', 'taxi', 'rental') DEFAULT 'private',
    registration_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_plate (plate_number),
    INDEX idx_chassis (chassis_number),
    INDEX idx_customer (customer_id)
);

-- Sigorta türleri tablosu
CREATE TABLE policy_types (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Poliçeler tablosu
CREATE TABLE policies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    policy_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id INT NOT NULL,
    vehicle_id INT NOT NULL,
    policy_type_id INT NOT NULL,
    insurance_company VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    premium_amount DECIMAL(12,2) NOT NULL,
    commission_rate DECIMAL(5,2) DEFAULT 0.00,
    commission_amount DECIMAL(12,2) DEFAULT 0.00,
    deductible DECIMAL(12,2) DEFAULT 0.00,
    coverage_limit DECIMAL(12,2),
    status ENUM('active', 'expired', 'cancelled', 'pending') DEFAULT 'pending',
    payment_status ENUM('paid', 'unpaid', 'partial', 'overdue') DEFAULT 'unpaid',
    notes TEXT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
    FOREIGN KEY (policy_type_id) REFERENCES policy_types(id),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_policy_number (policy_number),
    INDEX idx_customer (customer_id),
    INDEX idx_vehicle (vehicle_id),
    INDEX idx_status (status),
    INDEX idx_dates (start_date, end_date)
);

-- Ödemeler tablosu
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    policy_id INT NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    payment_type ENUM('full', 'installment') NOT NULL,
    installment_number INT,
    total_installments INT,
    due_date DATE NOT NULL,
    paid_date DATE,
    payment_method ENUM('cash', 'credit_card', 'bank_transfer', 'check') NOT NULL,
    transaction_id VARCHAR(100),
    status ENUM('pending', 'paid', 'failed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (policy_id) REFERENCES policies(id) ON DELETE CASCADE,
    INDEX idx_policy (policy_id),
    INDEX idx_due_date (due_date),
    INDEX idx_status (status)
);

-- Belgeler tablosu
CREATE TABLE documents (
    id INT PRIMARY KEY AUTO_INCREMENT,
    policy_id INT NOT NULL,
    document_type ENUM('policy', 'receipt', 'contract', 'other') NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size INT,
    mime_type VARCHAR(100),
    description TEXT,
    uploaded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (policy_id) REFERENCES policies(id) ON DELETE CASCADE,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_policy (policy_id),
    INDEX idx_type (document_type)
);

-- Sistem ayarları tablosu
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_by INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Varsayılan sigorta türlerini ekle
INSERT INTO policy_types (name, code, description) VALUES
('Kasko Sigortası', 'KASKO', 'Araç hasar sigortası'),
('Trafik Sigortası', 'TRAFIK', 'Zorunlu trafik sigortası'),
('Kasko + Trafik', 'KASKO_TRAFIK', 'Kasko ve trafik sigortası paketi');

-- Varsayılan admin kullanıcısı (şifre: admin123)
INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES
('admin', 'admin@sigorta.com', '$2b$10$rQZ8K9vL2mN3pO4qR5sT6uV7wX8yZ9aB0cD1eF2gH3iJ4kL5mN6oP7qR8sT9uV', 'Admin', 'User', 'admin');

-- Varsayılan sistem ayarları
INSERT INTO settings (setting_key, setting_value, description) VALUES
('company_name', 'Sigorta Acente Uygulaması', 'Şirket adı'),
('company_address', 'İstanbul, Türkiye', 'Şirket adresi'),
('company_phone', '+90 212 000 00 00', 'Şirket telefonu'),
('company_email', 'info@sigorta.com', 'Şirket e-posta adresi'),
('default_commission_rate', '15.00', 'Varsayılan komisyon oranı (%)'),
('policy_number_prefix', 'POL', 'Poliçe numarası öneki');
