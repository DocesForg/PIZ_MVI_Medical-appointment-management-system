-- ============================================================
-- V2: Seed Data - Initial test data for development
--
-- Creates:
--   - Admin user (admin/admin123)
--   - Doctor user (doctor/doctor123)
--   - Lab tech user (labtech/labtech123)
--   - Sample medications
--   - Sample patients
-- ============================================================

-- Passwords are BCrypt encoded
-- admin123 -> $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
-- doctor123 -> $2a$10$EqKcp1WFKbEflpmGv3IN4OVSWb8X/D.Bpe7jDlr4dB3VLVsRQLTnG
-- labtech123 -> $2a$10$kIzM/ZnEGLnPo/TkKfMiLOAGRaDkhg1GIvl2XK.8CSJ4lS0PxFHR6

INSERT INTO users (username, password, full_name, email, role, specialization, is_active) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Администратор Системы', 'admin@medical.ru', 'ADMIN', NULL, true),
('doctor', '$2a$10$EqKcp1WFKbEflpmGv3IN4OVSWb8X/D.Bpe7jDlr4dB3VLVsRQLTnG', 'Петров Иван Сергеевич', 'petrov@medical.ru', 'DOCTOR', 'Терапевт', true),
('surgeon', '$2a$10$EqKcp1WFKbEflpmGv3IN4OVSWb8X/D.Bpe7jDlr4dB3VLVsRQLTnG', 'Сидорова Елена Павловна', 'sidorova@medical.ru', 'DOCTOR', 'Хирург', true),
('labtech', '$2a$10$kIzM/ZnEGLnPo/TkKfMiLOAGRaDkhg1GIvl2XK.8CSJ4lS0PxFHR6', 'Козлов Алексей Дмитриевич', 'kozlov@medical.ru', 'LAB_TECH', 'Клиническая лаборатория', true)
ON CONFLICT (username) DO NOTHING;

-- Medications
INSERT INTO medications (name, inn, form, contraindications, interactions) VALUES
('Амоксициллин', 'Amoxicillin', 'Таблетки 500мг', 'Аллергия на пенициллины, мононуклеоз', 'Метотрексат - повышение токсичности;Варфарин - усиление антикоагулянтного эффекта'),
('Ибупрофен', 'Ibuprofen', 'Таблетки 400мг', 'Язвенная болезнь, почечная недостаточность', 'Аспирин - снижение кардиопротекции;Литий - повышение концентрации лития'),
('Метформин', 'Metformin', 'Таблетки 850мг', 'Почечная недостаточность, кетоацидоз', 'Алкоголь - лактоацидоз;Йодсодержащие контрастные вещества - почечная недостаточность'),
('Аторвастатин', 'Atorvastatin', 'Таблетки 20мг', 'Заболевания печени, беременность', 'Кларитромицин - повышение концентрации статина;Грейпфрутовый сок - повышение биодоступности'),
('Омепразол', 'Omeprazole', 'Капсулы 20мг', 'Индивидуальная непереносимость', 'Клопидогрел - снижение эффективности;Метотрексат - повышение концентрации'),
('Лозартан', 'Losartan', 'Таблетки 50мг', 'Беременность, билатеральный стеноз почечных артерий', 'Калийсберегающие диуретики - гиперкалиемия;НПВС - снижение гипотензивного эффекта'),
('Левотироксин', 'Levothyroxine', 'Таблетки 100мкг', 'Тиреотоксикоз, острый инфаркт миокарда', 'Кальций - снижение всасывания;Железо - снижение всасывания'),
('Аспирин', 'Acetylsalicylic acid', 'Таблетки 100мг', 'Язвенная болезнь, гемофилия, астма', 'Ибупрофен - снижение кардиопротекции;Варфарин - повышение риска кровотечения')
ON CONFLICT DO NOTHING;

-- Patients (assigned to doctor with id=2)
INSERT INTO patients (full_name, birth_date, policy_number, phone, email, address, doctor_id) VALUES
('Иванов Алексей Петрович', '1985-03-15', '7712345678901234', '+79161234567', 'ivanov@mail.ru', 'г. Москва, ул. Ленина, д. 10, кв. 5', 2),
('Смирнова Мария Ивановна', '1990-07-22', '7798765432109876', '+79169876543', 'smirnova@mail.ru', 'г. Москва, ул. Пушкина, д. 25, кв. 12', 2),
('Кузнецов Дмитрий Сергеевич', '1978-11-30', '7756789012345678', '+79165678901', 'kuznetsov@mail.ru', 'г. Москва, пр. Мира, д. 45, кв. 3', 3),
('Попова Анна Александровна', '1995-01-08', '7743210987654321', '+79164321098', 'popova@mail.ru', 'г. Москва, ул. Гагарина, д. 7, кв. 22', 2),
('Волков Сергей Николаевич', '1968-09-14', '7789012345678901', '+79168901234', 'volkov@mail.ru', 'г. Москва, Бульвар Рокоссовского, д. 3, кв. 18', 3)
ON CONFLICT (policy_number) DO NOTHING;

-- Prescriptions
INSERT INTO prescriptions (patient_id, doctor_id, medication_id, dosage, frequency, start_date, end_date, status, notes) VALUES
(1, 2, 1, '500 мг', '3 раза в день', '2026-05-01', '2026-05-14', 'ACTIVE', 'Принимать после еды'),
(1, 2, 5, '20 мг', '1 раз в день утром', '2026-05-01', '2026-05-30', 'ACTIVE', 'За 30 мин до еды'),
(2, 2, 3, '850 мг', '2 раза в день', '2026-04-15', '2026-07-15', 'ACTIVE', 'Контроль глюкозы крови'),
(3, 3, 4, '20 мг', '1 раз в день вечером', '2026-03-01', '2026-06-01', 'ACTIVE', 'Контроль липидного профиля через месяц'),
(4, 2, 2, '400 мг', '2 раза в день', '2026-05-05', '2026-05-12', 'COMPLETED', 'При болях')
ON CONFLICT DO NOTHING;

-- Lab orders
INSERT INTO lab_orders (patient_id, doctor_id, test_type, status, notes) VALUES
(1, 2, 'Общий анализ крови', 'COMPLETED', 'Плановый контроль'),
(2, 2, 'Глюкоза крови', 'PENDING', 'Натощак'),
(3, 3, 'Липидный профиль', 'IN_PROGRESS', 'Контроль на фоне терапии статинами'),
(4, 2, 'Общий анализ мочи', 'PENDING', NULL),
(5, 3, 'Коагулограмма', 'COMPLETED', 'Предоперационное обследование')
ON CONFLICT DO NOTHING;

-- Lab results for completed orders
INSERT INTO lab_results (lab_order_id, parameter, value, unit, reference_range, is_critical, uploaded_by) VALUES
(1, 'Гемоглобин', '142', 'г/л', '130-160', false, 'Козлов Алексей Дмитриевич'),
(1, 'Лейкоциты', '6.8', '×10⁹/л', '4.0-9.0', false, 'Козлов Алексей Дмитриевич'),
(1, 'Тромбоциты', '245', '×10⁹/л', '150-400', false, 'Козлов Алексей Дмитриевич'),
(1, 'СОЭ', '8', 'мм/ч', '2-15', false, 'Козлов Алексей Дмитриевич'),
(5, 'ПТИ', '95', '%', '70-120', false, 'Козлов Алексей Дмитриевич'),
(5, 'МНО', '1.1', '', '0.8-1.2', false, 'Козлов Алексей Дмитриевич'),
(5, 'Фибриноген', '3.2', 'г/л', '2.0-4.0', false, 'Козлов Алексей Дмитриевич')
ON CONFLICT DO NOTHING;

-- Medical records
INSERT INTO medical_records (patient_id, doctor_id, date, diagnosis, notes) VALUES
(1, 2, '2026-05-01', 'Острый бронхит', 'Кашель, температура 38.2. Назначен амоксициллин.'),
(2, 2, '2026-04-15', 'Сахарный диабет 2 типа', 'Гликированный гемоглобин 7.2%. Назначен метформин.'),
(3, 3, '2026-03-01', 'Гиперхолестеринемия', 'Общий холестерин 7.8 ммоль/л. Назначен аторвастатин.'),
(4, 2, '2026-05-05', 'ОРВИ, миалгия', 'Температура 37.5, боли в мышцах. Симптоматическая терапия.'),
(5, 3, '2026-05-08', 'Паховая грыжа', 'Планируется оперативное лечение. Предоперационное обследование.')
ON CONFLICT DO NOTHING;

-- Audit logs
INSERT INTO audit_logs (user_id, username, action, entity, entity_id, details) VALUES
(1, 'admin', 'SYSTEM_INIT', 'System', NULL, 'System initialized with seed data')
ON CONFLICT DO NOTHING;
