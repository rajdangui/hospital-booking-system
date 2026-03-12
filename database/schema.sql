-- Hospital Appointment Booking System - Database Schema
-- Run this script to initialize the database

CREATE DATABASE IF NOT EXISTS hospital_booking;
USE hospital_booking;

-- Users table (patients and admins)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  gender ENUM('male', 'female', 'other'),
  address TEXT,
  role ENUM('patient', 'admin') DEFAULT 'patient',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  department_id INT,
  specialization VARCHAR(150),
  qualification VARCHAR(200),
  experience_years INT DEFAULT 0,
  bio TEXT,
  consultation_fee DECIMAL(10,2) DEFAULT 0.00,
  available_days VARCHAR(100) DEFAULT 'Mon,Tue,Wed,Thu,Fri',
  start_time TIME DEFAULT '09:00:00',
  end_time TIME DEFAULT '17:00:00',
  slot_duration INT DEFAULT 30,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  reason TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);

-- Seed Departments
INSERT INTO departments (name, description, icon) VALUES
('Cardiology', 'Heart and cardiovascular system specialists', 'heart'),
('Neurology', 'Brain and nervous system specialists', 'brain'),
('Orthopedics', 'Bone, joint and muscle specialists', 'bone'),
('Dermatology', 'Skin, hair and nail specialists', 'shield'),
('Pediatrics', 'Healthcare for children and adolescents', 'baby'),
('Ophthalmology', 'Eye care and vision specialists', 'eye'),
('Oncology', 'Cancer diagnosis and treatment', 'activity'),
('General Medicine', 'Primary care and general health', 'stethoscope');

-- Seed Doctors
INSERT INTO doctors (name, email, phone, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, start_time, end_time, slot_duration) VALUES
('Dr. Sarah Mitchell', 'sarah.mitchell@hospital.com', '+1-555-0101', 1, 'Interventional Cardiology', 'MD, FACC, FSCAI', 15, 'Dr. Mitchell is a leading interventional cardiologist with expertise in complex coronary artery interventions and structural heart disease.', 250.00, 'Mon,Tue,Wed,Thu,Fri', '09:00:00', '17:00:00', 30),
('Dr. James Chen', 'james.chen@hospital.com', '+1-555-0102', 2, 'Stroke & Vascular Neurology', 'MD, PhD, FAAN', 12, 'Dr. Chen specializes in acute stroke management and neurovascular disorders with cutting-edge treatment approaches.', 280.00, 'Mon,Wed,Fri', '10:00:00', '18:00:00', 45),
('Dr. Emily Rodriguez', 'emily.rodriguez@hospital.com', '+1-555-0103', 3, 'Sports Medicine & Joint Replacement', 'MD, FRCS(Orth)', 10, 'Dr. Rodriguez is an orthopedic surgeon specializing in sports injuries and minimally invasive joint replacement surgery.', 220.00, 'Tue,Thu,Fri', '08:00:00', '16:00:00', 30),
('Dr. Michael Park', 'michael.park@hospital.com', '+1-555-0104', 4, 'Medical & Cosmetic Dermatology', 'MD, FAAD', 8, 'Dr. Park provides comprehensive dermatological care including skin cancer screening, acne treatment, and cosmetic procedures.', 180.00, 'Mon,Tue,Wed,Thu', '09:00:00', '17:00:00', 30),
('Dr. Lisa Thompson', 'lisa.thompson@hospital.com', '+1-555-0105', 5, 'Pediatric Cardiology', 'MD, FAAP', 14, 'Dr. Thompson is a dedicated pediatrician with sub-specialization in pediatric cardiac care, serving patients from birth through adolescence.', 200.00, 'Mon,Tue,Wed,Thu,Fri', '08:30:00', '16:30:00', 30),
('Dr. Robert Kim', 'robert.kim@hospital.com', '+1-555-0106', 6, 'Retina & Vitreous Surgery', 'MD, FACS', 18, 'Dr. Kim is a highly skilled ophthalmologist specializing in retinal diseases, macular degeneration, and vitreoretinal surgery.', 260.00, 'Mon,Wed,Thu,Fri', '09:00:00', '17:00:00', 45),
('Dr. Anna Williams', 'anna.williams@hospital.com', '+1-555-0107', 7, 'Medical Oncology', 'MD, PhD', 16, 'Dr. Williams is an oncologist with expertise in breast cancer, lung cancer, and novel immunotherapy treatments.', 300.00, 'Tue,Wed,Thu', '10:00:00', '17:00:00', 60),
('Dr. David Brown', 'david.brown@hospital.com', '+1-555-0108', 8, 'Internal Medicine', 'MD, MPH', 9, 'Dr. Brown provides comprehensive primary care with a focus on preventive medicine and chronic disease management.', 150.00, 'Mon,Tue,Wed,Thu,Fri', '08:00:00', '18:00:00', 30);

-- Seed Admin User (password: Admin@123)
INSERT INTO users (name, email, password, phone, role) VALUES
('System Admin', 'admin@hospital.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1-555-0000', 'admin');
