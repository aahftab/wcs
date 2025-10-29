-- Seed data for Halls and Departments
-- This file populates the database with initial hall and department data

-- Insert Halls
INSERT INTO halls (name, created_at, updated_at) VALUES
('Begum Azeezun Nisa Hall', NOW(), NOW()),
('Abdullah Hall', NOW(), NOW()),
('Begum Sultan Jahan Hall', NOW(), NOW()),
('Indira Gandhi Hall', NOW(), NOW()),
('Sarojini Naidu Hall', NOW(), NOW()),
('Bibi Fatima Hall', NOW(), NOW()),
('Aftab Hall', NOW(), NOW()),
('B.R. Ambedkar Hall', NOW(), NOW()),
('Hadi Hasan Hall', NOW(), NOW()),
('Mohsinul Mulk Hall', NOW(), NOW()),
('Mohammad Habib Hall', NOW(), NOW()),
('N.R.S.C. Hall', NOW(), NOW()),
('Nadeem Tarin Hall', NOW(), NOW()),
('Ross Masood Hall', NOW(), NOW()),
('Sir Syed Hall (North)', NOW(), NOW()),
('Sir Syed Hall (South)', NOW(), NOW()),
('Sir Shah Sulaiman Hall', NOW(), NOW()),
('Sir Ziauddin Hall', NOW(), NOW()),
('Viqarul Mulk Hall', NOW(), NOW());

-- Insert Departments
INSERT INTO departments (name, created_at, updated_at) VALUES
('Computer Science', NOW(), NOW()),
('Biochemistry', NOW(), NOW()),
('Industrial Chemistry', NOW(), NOW()),
('Chemistry', NOW(), NOW()),
('Mathematics', NOW(), NOW()),
('Statistics', NOW(), NOW()),
('Botany', NOW(), NOW()),
('Zoology', NOW(), NOW()),
('Geology', NOW(), NOW());
