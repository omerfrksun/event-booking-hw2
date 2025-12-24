PRAGMA foreign_keys = ON;

INSERT INTO Organizer (name, email, phone) VALUES
('Omega Events', 'contact@omegaevents.com', '+90 212 000 0000'),
('Marina Arts', 'hello@marinaarts.com', '+90 216 000 0000');

INSERT INTO Category (name, parent_category_id) VALUES
('Music', NULL),
('Rock', 1),
('Alternative Rock', 2),
('Tech', NULL),
('Cybersecurity', 4);

INSERT INTO User (full_name, email, password_hash) VALUES
('Omer Gunes', 'omer@example.com', 'hashed_pw_1'),
('Sample User', 'user@example.com', 'hashed_pw_2');

INSERT INTO Event (organizer_id, title, description, venue, start_time, end_time, capacity, tags_un1nf) VALUES
(1, 'Open-Air Rock Night', 'Live rock bands in an open-air venue.', 'Istanbul - Park Stage', '2026-01-10 19:00', '2026-01-10 23:30', 500, 'music,rock,open-air'),
(2, 'Cybersecurity Workshop', 'Hands-on intro to web security and SQL injection.', 'Istanbul - Marina Center', '2026-01-17 10:00', '2026-01-17 16:00', 120, 'tech,security,workshop');

INSERT INTO TicketType (event_id, name, price, quota) VALUES
(1, 'Regular', 300, 400),
(1, 'VIP', 900, 50),
(1, 'Student', 150, 50),
(2, 'Standard', 250, 100),
(2, 'Early Bird', 200, 20);

INSERT INTO EventCategory (event_id, category_id) VALUES
(1, 1),
(1, 2),
(2, 4),
(2, 5);
