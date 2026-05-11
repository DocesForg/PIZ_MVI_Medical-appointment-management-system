# Система управления медицинскими назначениями

## Архитектура

Проект построен на архитектуре **PCMEF** (Presentation-Control-Mediator-Entity-Foundation):

- **Presentation** — React frontend + Spring Boot Controllers
- **Control** — Spring Boot Services (бизнес-логика)
- **Mediator** — DTO-объекты для передачи данных между слоями
- **Entity** — JPA-сущности (доменная модель)
- **Foundation** — Spring Data JPA Repositories (доступ к данным)

---

## Запуск через Docker

### Предварительные требования

- Docker
- Docker Compose

### Команда запуска

```bash
docker-compose up --build
```

### Доступные сервисы после запуска

| Сервис | URL |
|--------|-----|
| Frontend (React) | http://localhost:80 |
| Backend API | http://localhost:8080/api |
| Swagger UI | http://localhost:8080/swagger-ui.html |
| OpenAPI JSON | http://localhost:8080/api-docs |
| PostgreSQL | localhost:5432 |

### Данные для входа (предустановленные)

| Пользователь | Логин | Пароль | Роль |
|--------------|-------|--------|------|
| Администратор | admin | admin123 | ADMIN |
| Врач (терапевт) | doctor | doctor123 | DOCTOR |
| Врач (хирург) | surgeon | doctor123 | DOCTOR |
| Лаборант | labtech | labtech123 | LAB_TECH |

### Остановка

```bash
docker-compose down
```

Для удаления данных БД:

```bash
docker-compose down -v
```

---

## Локальная разработка (без Docker)

### Backend

```bash
cd backend
# Требуется запущенный PostgreSQL на localhost:5432
# Создать БД: medical_db, пользователь: medical_user, пароль: medical_pass
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend запустится на http://localhost:5173 с проксированием API-запросов на http://localhost:8080.

---

## REST API Эндпоинты

Все эндпоинты доступны без авторизации.

### Аутентификация (`/api/auth`)

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/auth/login` | Вход в систему (возвращает JWT токены) |
| POST | `/api/auth/register` | Регистрация нового пользователя (поле `role` определяет роль) |
| POST | `/api/auth/refresh` | Обновление access токена по refresh токену |
| POST | `/api/auth/logout` | Выход из системы |
| GET | `/api/auth/me` | Получить текущего пользователя |

#### Пример регистрации

```json
POST /api/auth/register
{
  "username": "newuser",
  "password": "pass123",
  "fullName": "Новый Пользователь",
  "email": "new@mail.ru",
  "role": "PATIENT"
}
```

Допустимые роли: `DOCTOR`, `PATIENT`, `LAB_TECH`, `ADMIN`

> На фронтенде при регистрации роль всегда устанавливается как PATIENT.

### Пациенты (`/api/patients`)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/patients` | Список всех пациентов |
| GET | `/api/patients/{id}` | Карта пациента по ID |
| POST | `/api/patients` | Регистрация нового пациента |
| PUT | `/api/patients/{id}` | Обновление данных пациента |
| GET | `/api/patients/{id}/records` | Медицинская карта (история болезней) |

### Назначения (`/api/prescriptions`)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/prescriptions` | Список назначений (фильтры: `patientId`, `status`) |
| GET | `/api/prescriptions/{id}` | Назначение по ID |
| POST | `/api/prescriptions` | Создание назначения |
| PATCH | `/api/prescriptions/{id}/status` | Изменение статуса (ACTIVE/COMPLETED/CANCELLED) |
| GET | `/api/prescriptions/check-compatibility` | Проверка совместимости препаратов |

### Лаборатория (`/api/lab`)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/lab/orders` | Список направлений (фильтры: `patientId`, `status`) |
| GET | `/api/lab/orders/{id}` | Направление по ID (с результатами) |
| POST | `/api/lab/orders` | Создание направления на анализ |
| POST | `/api/lab/orders/{id}/results` | Загрузка результатов анализов |
| PATCH | `/api/lab/orders/{id}/status` | Изменение статуса направления |

### Препараты (`/api/medications`)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/medications` | Все препараты |
| GET | `/api/medications/{id}` | Препарат по ID |
| GET | `/api/medications/search?q=...` | Поиск по названию или МНН |

### Администрирование (`/api/admin`)

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/admin/staff` | Список персонала |
| POST | `/api/admin/staff` | Создание учётной записи сотрудника |
| PUT | `/api/admin/staff/{id}` | Обновление данных сотрудника |
| GET | `/api/admin/audit-logs` | Журнал аудита (фильтр: `userId`) |
| GET | `/api/admin/stats` | Статистика системы |

---

## Сущности базы данных

### users
Пользователи системы (врачи, пациенты, лаборанты, администраторы).

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| username | VARCHAR(100) | Логин (уникальный) |
| password | VARCHAR(255) | Хэш пароля (BCrypt) |
| full_name | VARCHAR(255) | ФИО |
| email | VARCHAR(255) | Email (уникальный) |
| role | VARCHAR(20) | Роль: DOCTOR, PATIENT, LAB_TECH, ADMIN |
| specialization | VARCHAR(255) | Специализация (для врачей) |
| is_active | BOOLEAN | Активен ли аккаунт |
| created_at | TIMESTAMP | Дата создания |
| refresh_token | TEXT | Refresh токен |

### patients
Реестр пациентов.

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| full_name | VARCHAR(255) | ФИО пациента |
| birth_date | DATE | Дата рождения |
| policy_number | VARCHAR(50) | Номер полиса (уникальный) |
| phone | VARCHAR(50) | Телефон |
| email | VARCHAR(255) | Email |
| address | TEXT | Адрес |
| doctor_id | BIGINT | FK на users (лечащий врач) |
| registered_at | TIMESTAMP | Дата регистрации |

### medications
Справочник лекарственных препаратов.

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| name | VARCHAR(255) | Торговое название |
| inn | VARCHAR(255) | Международное непатентованное название |
| form | VARCHAR(100) | Форма выпуска |
| contraindications | TEXT | Противопоказания |
| interactions | TEXT | Взаимодействия (через ";") |

### prescriptions
Медицинские назначения.

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| patient_id | BIGINT | FK на patients |
| doctor_id | BIGINT | FK на users (назначивший врач) |
| medication_id | BIGINT | FK на medications |
| dosage | VARCHAR(100) | Дозировка |
| frequency | VARCHAR(100) | Частота приёма |
| start_date | DATE | Дата начала |
| end_date | DATE | Дата окончания |
| status | VARCHAR(20) | Статус: ACTIVE, COMPLETED, CANCELLED |
| notes | TEXT | Примечания |
| created_at | TIMESTAMP | Дата создания |

### lab_orders
Направления на лабораторные исследования.

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| patient_id | BIGINT | FK на patients |
| doctor_id | BIGINT | FK на users (направивший врач) |
| test_type | VARCHAR(255) | Тип анализа |
| status | VARCHAR(20) | Статус: PENDING, IN_PROGRESS, COMPLETED, CRITICAL |
| created_at | TIMESTAMP | Дата создания |
| completed_at | TIMESTAMP | Дата выполнения |
| notes | TEXT | Примечания |

### lab_results
Результаты лабораторных исследований.

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| lab_order_id | BIGINT | FK на lab_orders |
| parameter | VARCHAR(255) | Исследуемый параметр |
| value | VARCHAR(100) | Значение |
| unit | VARCHAR(50) | Единица измерения |
| reference_range | VARCHAR(100) | Референсный диапазон (норма) |
| is_critical | BOOLEAN | Критическое отклонение |
| notes | TEXT | Примечания |
| uploaded_by | VARCHAR(255) | Кто загрузил |
| uploaded_at | TIMESTAMP | Когда загружено |

### medical_records
Медицинская карта (история болезней).

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| patient_id | BIGINT | FK на patients |
| doctor_id | BIGINT | FK на users |
| date | DATE | Дата записи |
| diagnosis | VARCHAR(500) | Диагноз |
| notes | TEXT | Примечания |

### audit_logs
Журнал аудита (логирование действий).

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | BIGSERIAL | Первичный ключ |
| user_id | BIGINT | ID пользователя |
| username | VARCHAR(100) | Имя пользователя |
| action | VARCHAR(100) | Действие (LOGIN, CREATE, UPDATE, etc.) |
| entity | VARCHAR(100) | Сущность |
| entity_id | BIGINT | ID сущности |
| details | TEXT | Детали |
| timestamp | TIMESTAMP | Время действия |

---

## Технологический стек

### Backend
- Java 17
- Spring Boot 3.2.5
- Spring Security + JWT
- Spring Data JPA + Hibernate
- Flyway (миграции БД)
- SpringDoc OpenAPI (Swagger)
- Lombok
- Maven

### Frontend
- React 18 + TypeScript
- Vite
- React Router 6
- Axios
- Tailwind CSS
- Lucide React (иконки)

### Инфраструктура
- PostgreSQL 16
- Docker + Docker Compose
- Nginx (обслуживание фронтенда + reverse proxy)

---

## Структура проекта

```
project/
├── docker-compose.yml
├── guide.md
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/medical/system/
│       ├── MedicalSystemApplication.java
│       ├── config/          # Security, OpenAPI, Exception handling
│       ├── controller/      # REST controllers (Presentation layer)
│       ├── dto/             # Data Transfer Objects (Mediator layer)
│       ├── entity/          # JPA Entities (Entity layer)
│       ├── repository/      # Data repositories (Foundation layer)
│       ├── security/        # JWT filter and service
│       └── service/         # Business logic (Control layer)
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    └── src/
        ├── api/             # API client (Axios)
        ├── auth/            # Auth context, protected routes
        ├── components/      # Shared UI components
        ├── hooks/           # Custom hooks
        ├── pages/           # Page components
        └── types/           # TypeScript types
```
