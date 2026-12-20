
USE riciklimi;

-- 1. Perdoruesit
INSERT INTO users (full_name, email, role) VALUES
('Arta Krasniqi', 'arta@example.com', 'citizen'),
('Blerim Gashi', 'blerim@example.com', 'worker'),
('Elira Berisha', 'elira@example.com', 'citizen'),
('Driton Hoxha', 'driton@example.com', 'admin'),
('Sara Mustafa', 'sara@example.com', 'worker');

-- 2. Pikat e grumbullimit
INSERT INTO collection_points
(point_name, location, opening_hours) VALUES
('Pika Qendrore', 'Prishtine', '08:00 - 18:00'),
('Pika e Gjelber', 'Prishtine', '09:00 - 17:00'),
('Pika e Riciklimit', 'Fushe Kosove', '08:00 - 16:00'),
('Pika Lindore', 'Prishtine', '08:00 - 17:00'),
('Pika Perendimore', 'Obiliq', '09:00 - 18:00');

-- 3. Materialet
INSERT INTO materials
(material_name, description) VALUES
('Plastikë', 'Shishe dhe ambalazhe plastike'),
('Letër', 'Gazeta dhe karton'),
('Qelq', 'Shishe dhe ene qelqi'),
('Metal', 'Kanaqe dhe materiale metalike');

-- 4. Dorezimet
INSERT INTO deliveries
(user_id, point_id, delivery_date) VALUES
(1, 1, '2026-12-10'),
(3, 2, '2026-12-11'),
(1, 3, '2026-12-12'),
(2, 1, '2026-12-13'),
(5, 4, '2026-12-14');

-- 5. Detajet e dorezimeve
INSERT INTO delivery_details
(delivery_id, material_id, quantity) VALUES
(1, 1, 5.00),
(1, 2, 3.00),
(2, 3, 4.50),
(3, 4, 2.00),
(4, 1, 7.00),
(5, 2, 6.00);
