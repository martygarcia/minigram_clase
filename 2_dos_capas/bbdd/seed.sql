INSERT INTO users (username, email, password, avatar_filename) VALUES
('a', 'carlos@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'sofia.png'),
('aa', 'ana@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'sofia.jpg'),
('aaa', 'lucia@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', NULL),
('pedro_tech', 'pedro@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'sofia.png'),
('sofia_ux', 'sofia@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'sofia.png');

INSERT INTO posts (user_id, caption, image_filename) VALUES
(1, 'Mi primer post configurando PostgreSQL 🚀', 'sofia.jpeg'),
(2, 'Diseñando nuevas interfaces con Angular Material.', 'ffd360fd-98f4-4e5e-b30a-57ccd4ea9742.png'),
(3, 'Un café y a tirar código todo el día ☕', 'ffd360fd-98f4-4e5e-b30a-57ccd4ea9742.png'),
(4, '¿Cuál es su framework favorito este año?', 'ffd360fd-98f4-4e5e-b30a-57ccd4ea9742.png'),
(5, 'Probando componentes standalone en producción.', 'ffd360fd-98f4-4e5e-b30a-57ccd4ea9742.png');