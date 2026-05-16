# Практическая работа 4 ПИ

*Document Type: DOCX*

## Table of Contents

  - [**Выполнил:**](#выполнил)
  - [**Проверил:**](#проверил)
    - [**Л****абораторная работа ****4****. ****Проектирование базы данных и объектно-реляционное отображение (ORM)**](#лабораторная-работа-4-проектирование-базы-данных-и-объектно-реляционное-отображение-orm)
  - [**1****. Введение**](#1-введение)
  - [**2****. Исходная Domain Model (из ЛР2)**](#2-исходная-domain-model-из-лр2)
  - [**3****. Проектирование базы данных**](#3-проектирование-базы-данных)
  - [**3****.1. Таблица сущностей и атрибутов**](#31-таблица-сущностей-и-атрибутов)
  - [**3****.2. ER-диаграмма (логическая модель)**](#32-er-диаграмма-логическая-модель)
    - [**3****.3. Обоснование нормализации (проверка 1НФ, 2НФ, 3НФ)**](#33-обоснование-нормализации-проверка-1нф-2нф-3нф)
  - [**3****.4. Спецификация связей и внешних ключей**](#34-спецификация-связей-и-внешних-ключей)
  - [**3****.5. Индексы и ограничения**](#35-индексы-и-ограничения)
  - [**4****. DDL-скрипты**](#4-ddl-скрипты)
  - [**5****. ORM-****стратегия**](#5-orm-стратегия)
    - [**5****.1. JPA-****аннотации**** ****для**** ****ключевых**** ****сущностей**](#51-jpa-аннотации-для-ключевых-сущностей)
  - [**5****.2. Стратегия отображения связей**](#52-стратегия-отображения-связей)
  - [**5****.3. Стратегия наследования**](#53-стратегия-наследования)
  - [**6****. ****Заключение**](#6-заключение)
  - [**7****. Список использованных источников**](#7-список-использованных-источников)
  - [**8****. Приложения**](#8-приложения)
  - [**Приложение Б. Код классов ****Entity**** с аннотациями**](#приложение-б-код-классов-entity-с-аннотациями)
    - [**Приложение В. Диаграмма классов в нотации UML (****PlantUML**** код)**](#приложение-в-диаграмма-классов-в-нотации-uml-plantuml-код)



Отчет к практической работе № 4

Тема:** **Проектирование базы данных и объектно-реляционное отображение (ORM)

Дисциплина:** **Программная инженерия


|  |  | ## **Выполнил:** |
| --- | --- | --- |
|  |  | Мальцев Виталий Игоревич  3 курс, группа ПИЖ-б-о-23-2  направление подготовки: 09.03.04 «Программная инженерия»  ## **Проверил:**  И.о. заместителя директора Института математики и информационных технологий имени профессора Н.И. Червякова по учебной работе, заведующий кафедрой прикладной информатики  Потапов И.Р. |



### **Л****абораторная работа ****4****. ****Проектирование базы данных и объектно-реляционное отображение (ORM)**

**Цель работы****. **освоить методику проектирования реляционной базы данных на основе объектной модели предметной области, включая нормализацию до третьей нормальной формы, создание DDL-скриптов и разработку стратегии объектно-реляционного отображения (ORM) для последующей реализации в слое Foundation архитектуры PCMEF.

**Вариант 7.** Система управления медицинскими назначениями учёт пациентов, назначения, результаты анализов



## **1****. Введение**

Цель работы: Освоить методику проектирования реляционной базы данных на основе объектной модели предметной области, включая нормализацию до третьей нормальной формы (3НФ), создание DDL-скриптов и разработку стратегии объектно-реляционного отображения (ORM) для последующей реализации в слое Foundation архитектуры PCMEF.

Проект представляет собой информационную систему «Управление медицинскими назначениями», предназначенную для автоматизации процессов учета пациентов, формирования электронных рецептов, направления на анализы и интеграции с лабораторными службами. Система поддерживает роли врачей, пациентов, лаборантов и администраторов, обеспечивая безопасное хранение персональных данных в соответствии с ФЗ-152. Архитектура системы построена по паттерну PCMEF, где проектируемая база данных относится к слою Foundation.


## **2****. Исходная Domain Model (из ЛР2)**

Основой для проектирования БД послужила модель предметной области, разработанная в Лабораторной работе №2. Ключевые сущности модели:

Patient (Пациент): Владелец медицинской карты.
MedicalStaff (Медперсонал): Абстрактный родитель для врачей и лаборантов.
Doctor (Врач): Наследник персонала, создатель назначений.
LabTechnician (Лаборант): Наследник персонала, исполнитель анализов.
Prescription (Назначение): Документ с предписаниями врача.
PrescriptionItem (Элемент назначения): Детализация препарата или процедуры в рамках назначения.
Medication (Препарат): Справочник лекарств.
LabRequest (Направление): Запрос на анализ.
LabResult (Результат): Данные исследования.
MedicalRecord (Медкарта): Агрегат истории болезни.
Связи между сущностями включают наследование (Doctor extends MedicalStaff), агрегацию (Prescription содержит PrescriptionItem) и ассоциации (Patient имеет MedicalRecord).

![image_001_spd2m_image1.png](images/image_001_spd2m_image1.png)
*Рисунок ********1**** - Диаграмма классов*


## **3****. Проектирование базы данных**

## **3****.1. Таблица сущностей и атрибутов**

Ниже приведена таблица соответствия классов предметной области таблицам реляционной БД с указанием типов данных PostgreSQL.

| Сущность (Класс) | Таблица (SQL) | Атрибуты (Поля) | Тип данных (Java) | Тип данных (SQL) | Ограничения |
| --- | --- | --- | --- | --- | --- |
| Patient | patients | id, firstName, lastName, birthDate, policyNumber, phone, email | Long, String, Date, String | BIGSERIAL, VARCHAR, DATE, VARCHAR | PK, UNIQUE(policyNumber) |
| MedicalStaff | medical_staff | id, fullName, specialization, licenseNumber, roleType | Long, String, String | BIGSERIAL, VARCHAR, VARCHAR, CHAR(1) | PK, NOT NULL |
| Doctor | medical_staff | (наследуется) + department | String | VARCHAR | FK -> medical_staff |
| LabTechnician | medical_staff | (наследуется) + labId | String | VARCHAR | FK -> medical_staff |
| Prescription | prescriptions | id, patientId, doctorId, createDate, diagnosisCode, status, validUntil | Long, Long, LocalDateTime, String, Enum, Date | BIGSERIAL, BIGINT, TIMESTAMP, VARCHAR, VARCHAR, DATE | PK, FK(patient), FK(doctor) |
| PrescriptionItem | prescription_items | id, prescriptionId, medicationId, dosage, frequency, durationDays | Long, Long, String, Int | BIGSERIAL, BIGINT, VARCHAR, INT | PK, FK(prescription), FK(medication) |
| Medication | medications | id, name, mnnCode, contraindications | Long, String, String | BIGSERIAL, VARCHAR, TEXT | PK, UNIQUE(mnnCode) |
| LabRequest | lab_requests | id, patientId, doctorId, requestDate, priority, type | Long, Long, LocalDateTime, Enum, String | BIGSERIAL, BIGINT, TIMESTAMP, VARCHAR, VARCHAR | PK, FK(patient), FK(doctor) |
| LabResult | lab_results | id, requestId, resultDate, dataValue, isNormal, comment | Long, Long, LocalDateTime, String, Boolean | BIGSERIAL, BIGINT, TIMESTAMP, TEXT, BOOL | PK, UNIQUE(requestId), FK(request) |
| MedicalRecord | medical_records | id, patientId, openDate, closeDate, summary | Long, Long, Date, Date, String | BIGSERIAL, BIGINT, DATE, DATE, TEXT | PK, UNIQUE(patientId), FK(patient) |



## **3****.2. ER-диаграмма (логическая модель)**

![image_002_spd2m_image2.png](images/image_002_spd2m_image2.png)
*Рисунок ********2**** - ER-диаграмма*

Описание логики диаграммы:

Таблица medical_staff является общей для врачей и лаборантов (реализация наследования).
prescriptions связана с patients и medical_staff (как doctor).
prescription_items реализует связь многие-ко-многим между prescriptions и medications, храня контекст (дозировку).
lab_results имеет связь 1:1 с lab_requests.
medical_records имеет связь 1:1 с patients.
### **3****.3. Обоснование нормализации (проверка 1НФ, 2НФ, 3НФ)**

Проведен анализ спроектированной схемы на соответствие нормальным формам.

1 Нормальная форма (1НФ):

Требование: Все атрибуты атомарны, нет повторяющихся групп.

Анализ: Все поля таблиц содержат скалярные значения (например, dosage - строка, а не список препаратов). Списки препаратов вынесены в отдельную таблицу prescription_items. Первичные ключи определены для всех таблиц.

2 Нормальная форма (2НФ):

Требование: Нахождение в 1НФ и зависимость неключевых атрибутов от полного первичного ключа (актуально для составных ключей).

Анализ: Во всех таблицах используются суррогатные первичные ключи (id типа BIGSERIAL). Следовательно, частичные зависимости исключены по определению. В таблице prescription_items атрибуты dosage, frequency зависят от id записи, а не частично от prescription_id или medication_id.

3 Нормальная форма (3НФ):

Требование: Нахождение в 2НФ и отсутствие транзитивных зависимостей (неключевые поля не зависят друг от друга).

Анализ:

В таблице prescriptions: поля diagnosisCode, status зависят только от id назначения. Зависимости doctor_id -> department нет, так как данные о враче (включая отделение) хранятся в таблице medical_staff.
В таблице lab_results: поле dataValue зависит от request_id, но не от patient_id напрямую (patient_id есть в lab_requests). Выделение lab_results в отдельную таблицу устранило бы дублирование, если бы мы хранили результаты в запросе.
Наследование medical_staff: выделение общих полей (ФИО, лицензия) в родительскую таблицу устранило дублирование данных для разных ролей.
## **3****.4. Спецификация связей и внешних ключей**

| Связь | Тип | Таблица (FK) | Поле FK | Таблица (PK) | Поле PK | Действие при удалении (ON DELETE) |
| --- | --- | --- | --- | --- | --- | --- |
| Patient → Prescription | 1:N | prescriptions | patient_id | patients | id | CASCADE (история важна, но анонимизация возможна) |
| Doctor → Prescription | 1:N | prescriptions | doctor_id | medical_staff | id | SET NULL (сохранить назначение, даже если врач уволен) |
| Prescription → Item | 1:N | prescription_items | prescription_id | prescriptions | id | CASCADE (удаление назначения удаляет состав) |
| Medication → Item | 1:N | prescription_items | medication_id | medications | id | RESTRICT (нельзя удалить препарат, если он в истории) |
| Patient → Record | 1:1 | medical_records | patient_id | patients | id | CASCADE |
| Request → Result | 1:1 | lab_results | request_id | lab_requests | id | CASCADE |



## **3****.5. Индексы и ограничения**

Для обеспечения производительности и целостности данных предусмотрены:

Индексы:

idx_patients_policy ON patients(policy_number) - быстрый поиск пациента по полису.
idx_prescriptions_patient ON prescriptions(patient_id) - быстрая выборка истории назначений.
idx_prescriptions_date ON prescriptions(create_date) - отчеты по периодам.
idx_lab_results_request ON lab_results(request_id) - быстрый доступ к результату по направлению.
idx_staff_role ON medical_staff(role_type) - фильтрация врачей/лаборантов.
Ограничения (Constraints):

CHECK (birth_date < CURRENT_DATE) - дата рождения не может быть в будущем.
CHECK (dosage IS NOT NULL) - дозировка обязательна.
UNIQUE (policy_number) - уникальность полиса ОМС/ДМС.
CHECK (role_type IN ('D', 'L')) - валидация дискриминатора роли.

## **4****. DDL-скрипты**

Полный скрипт создания схемы базы данных в СУБД PostgreSQL.

-- Создание таблицы пациентов**CREATE** **TABLE** patients (    **id** BIGSERIAL **PRIMARY** **KEY**,    first_name VARCHAR(100) **NOT** **NULL**,    last_name VARCHAR(100) **NOT** **NULL**,    birth_date DATE **NOT** **NULL**,    policy_number VARCHAR(20) **NOT** **NULL** **UNIQUE**,    phone VARCHAR(20),    email VARCHAR(255),    **CONSTRAINT** chk_patient_birth_date **CHECK** (birth_date < CURRENT_DATE));-- Создание таблицы медперсонала (реализация наследования)**CREATE** **TABLE** medical_staff (    **id** BIGSERIAL **PRIMARY** **KEY**,    full_name VARCHAR(150) **NOT** **NULL**,    specialization VARCHAR(100),    license_number VARCHAR(50) **NOT** **NULL** **UNIQUE**,    role_type CHAR(1) **NOT** **NULL** **CHECK** (role_type **IN** ('D', 'L')), -- D=Doctor, L=LabTech    department VARCHAR(100), -- Только для врачей    lab_id VARCHAR(50)       -- Только для лаборантов);-- Справочник препаратов**CREATE** **TABLE** medications (    **id** BIGSERIAL **PRIMARY** **KEY**,    name VARCHAR(200) **NOT** **NULL**,    mnn_code VARCHAR(100) **UNIQUE**,    contraindications TEXT);-- Назначения**CREATE** **TABLE** prescriptions (    **id** BIGSERIAL **PRIMARY** **KEY**,    patient_id BIGINT **NOT** **NULL**,    doctor_id BIGINT **NOT** **NULL**,    create_date TIMESTAMP **NOT** **NULL** **DEFAULT** CURRENT_TIMESTAMP,    diagnosis_code VARCHAR(20),    status VARCHAR(20) **NOT** **NULL** **DEFAULT** 'ACTIVE',    valid_until DATE,    **CONSTRAINT** fk_pres_patient **FOREIGN** **KEY** (patient_id) **REFERENCES** patients(**id**) **ON** **DELETE** **CASCADE**,    **CONSTRAINT** fk_pres_doctor **FOREIGN** **KEY** (doctor_id) **REFERENCES** medical_staff(**id**) **ON** **DELETE** **SET** **NULL**);-- Элементы назначения (связь с препаратами)**CREATE** **TABLE** prescription_items (    **id** BIGSERIAL **PRIMARY** **KEY**,    prescription_id BIGINT **NOT** **NULL**,    medication_id BIGINT **NOT** **NULL**,    dosage VARCHAR(50) **NOT** **NULL**,    frequency VARCHAR(50),    duration_days INT,    **CONSTRAINT** fk_item_pres **FOREIGN** **KEY** (prescription_id) **REFERENCES** prescriptions(**id**) **ON** **DELETE** **CASCADE**,    **CONSTRAINT** fk_item_med **FOREIGN** **KEY** (medication_id) **REFERENCES** medications(**id**) **ON** **DELETE** **RESTRICT**);-- Направления на анализы**CREATE** **TABLE** lab_requests (    **id** BIGSERIAL **PRIMARY** **KEY**,    patient_id BIGINT **NOT** **NULL**,    doctor_id BIGINT **NOT** **NULL**,    request_date TIMESTAMP **NOT** **NULL** **DEFAULT** CURRENT_TIMESTAMP,    priority VARCHAR(20) **DEFAULT** 'NORMAL',    **type** VARCHAR(100) **NOT** **NULL**,    **CONSTRAINT** fk_req_patient **FOREIGN** **KEY** (patient_id) **REFERENCES** patients(**id**) **ON** **DELETE** **CASCADE**,    **CONSTRAINT** fk_req_doctor **FOREIGN** **KEY** (doctor_id) **REFERENCES** medical_staff(**id**) **ON** **DELETE** **SET** **NULL**);-- Результаты анализов**CREATE** **TABLE** lab_results (    **id** BIGSERIAL **PRIMARY** **KEY**,    request_id BIGINT **NOT** **NULL** **UNIQUE**,    result_date TIMESTAMP **NOT** **NULL** **DEFAULT** CURRENT_TIMESTAMP,    data_value TEXT,    is_normal BOOLEAN,    **comment** TEXT,    **CONSTRAINT** fk_res_request **FOREIGN** **KEY** (request_id) **REFERENCES** lab_requests(**id**) **ON** **DELETE** **CASCADE**);-- Медицинские карты**CREATE** **TABLE** medical_records (    **id** BIGSERIAL **PRIMARY** **KEY**,    patient_id BIGINT **NOT** **NULL** **UNIQUE**,    open_date DATE **NOT** **NULL** **DEFAULT** CURRENT_DATE,    close_date DATE,    **summary** TEXT,    **CONSTRAINT** fk_rec_patient **FOREIGN** **KEY** (patient_id) **REFERENCES** patients(**id**) **ON** **DELETE** **CASCADE**);-- Создание индексов**CREATE** **INDEX** idx_patients_policy **ON** patients(policy_number);**CREATE** **INDEX** idx_prescriptions_patient **ON** prescriptions(patient_id);**CREATE** **INDEX** idx_prescriptions_date **ON** prescriptions(create_date);**CREATE** **INDEX** idx_staff_role **ON** medical_staff(role_type);


## **5****. ORM-****стратегия**

Для реализации слоя Persistence в архитектуре PCMEF используется технология JPA (Hibernate).

### **5****.1. JPA-****аннотации**** ****для**** ****ключевых**** ****сущностей**

Сущность Patient:

@Entity@Table(name = "patients")**public** **class** Patient {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    **private** Long id;    @Column(name = "first_name", nullable = **false**)    **private** String firstName;    @Column(name = "policy_number", unique = **true**, nullable = **false**)    **private** String policyNumber;    @OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = **true**)    **private** MedicalRecord medicalRecord;    @OneToMany(mappedBy = "patient", cascade = CascadeType.PERSIST)    **private** List<Prescription> prescriptions = **new** ArrayList<>();        // Getters, Setters, Constructors}

Сущность Prescription:

@Entity@Table(name = "prescriptions")**public** **class** Prescription {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    **private** Long id;    @ManyToOne(fetch = FetchType.LAZY)    @JoinColumn(name = "patient_id", nullable = **false**)    **private** Patient patient;    @ManyToOne(fetch = FetchType.LAZY)    @JoinColumn(name = "doctor_id")    **private** MedicalStaff doctor;    @OneToMany(mappedBy = "prescription", cascade = CascadeType.ALL, orphanRemoval = **true**)    **private** List<PrescriptionItem> items = **new** ArrayList<>();    @Column(nullable = **false**)    **private** LocalDateTime createDate;        // Getters, Setters}

## **5****.2. Стратегия отображения связей**

Один-ко-многим (1:N): Реализовано через аннотации @OneToMany (на стороне владельца агрегата, например, Prescription) и @ManyToOne (на стороне элемента, PrescriptionItem). Используется CascadeType.ALL для элементов, чтобы сохранение назначения автоматически сохраняло его состав. orphanRemoval = true гарантирует удаление элементов, исключенных из списка.

Один-к-одному (1:1): Реализовано между Patient и MedicalRecord, а также LabRequest и LabResult. Внешний ключ находится в таблице дочерней сущности (medical_records, lab_results) с ограничением UNIQUE.

Многие-ко-многим (M:N): В данной схеме явно не используется, так как связь Prescription ↔ Medication разорвана через сущность PrescriptionItem, что позволяет хранить атрибуты связи (дозировку). Это более гибкий подход, чем прямая M:N связь.

## **5****.3. Стратегия наследования**

Для иерархии классов MedicalStaff → Doctor, LabTechnician выбрана стратегия Single Table (Одна таблица на иерархию).

Обоснование: У врачей и лаборантов много общих полей (ФИО, лицензия), а специфических полей мало (department vs lab_id). Эта стратегия обеспечивает наилучшую производительность запросов (отсутствие JOIN) и простоту поддержки.

Реализация:

@Entity@Table(name = "medical_staff")@Inheritance(strategy = InheritanceType.SINGLE_TABLE)@DiscriminatorColumn(name = "role_type", discriminatorType = DiscriminatorType.CHAR)**public** **abstract** **class** MedicalStaff {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    **private** Long id;    // общие поля}@Entity@DiscriminatorValue("D")**public** **class** Doctor **extends** MedicalStaff {    **private** String department;    // специфичные методы}@Entity@DiscriminatorValue("L")**public** **class** LabTechnician **extends** MedicalStaff {    **private** String labId;}


## **6****. ****Заключение**

В рамках выполнения данной лабораторной работы был успешно завершен критически важный этап перехода от объектно-ориентированного анализа к физическому проектированию системы хранения данных для проекта «Система управления медицинскими назначениями». Основной результат работы заключается в создании целостной, нормализованной реляционной модели, которая полностью соответствует бизнес-требованиям, выявленным на предыдущих этапах проектирования, и готова к реализации в слое Foundation архитектуры PCMEF.

Ключевым достижением стало преобразование логической Domain Model в оптимизированную схему базы данных PostgreSQL. В ходе работы была проведена тщательная нормализация таблиц до третьей нормальной формы (3НФ), что позволило устранить избыточность данных, исключить аномалии при вставке, обновлении и удалении записей, а также гарантировать согласованность медицинской информации. Особое внимание было уделено корректному отображению сложных предметных областей, таких как иерархия медицинского персонала и детализация составных назначений, что потребовало выбора специфических стратегий маппинга, включая использование таблицы-наследника для ролей сотрудников и связующей таблицы для элементов рецептов.

Разработанный комплект DDL-скриптов обеспечивает не только создание структуры таблиц, но и внедрение механизмов целостности данных на уровне СУБД. Применение внешних ключей с каскадными операциями, уникальных ограничений для идентификационных номеров пациентов и препаратов, а также проверочных ограничений (CHECK) для валидации статусов и дат, создает надежный фундамент для безопасной эксплуатации системы. Дополнительно введенные индексы гарантируют высокую производительность выборки данных даже при росте объема информации, что особенно важно для оперативного доступа врачей к историям болезней и результатам анализов.

Определенная стратегия объектно-реляционного отображения (ORM) с использованием стандарта JPA и реализации Hibernate замыкает цикл проектирования, предоставляя разработчикам четкую спецификацию для кодирования слоя персистентности. Выбор стратегии наследования `SINGLE_TABLE` для сущностей медперсонала и конфигурация каскадных операций для агрегатов «Назначение» позволяют эффективно использовать возможности фреймворка, сохраняя при этом чистоту доменной модели и изолируя бизнес-логику от деталей хранения данных.


## **7****. Список использованных источников**

Мартин Р. Чистая архитектура. Искусство разработки программного обеспечения. - СПб.: Питер, 2018.
Бауман Д. и др. Проектирование баз данных. - М.: Вильямс, 2021.
Документация Hibernate ORM [Электронный ресурс]. – URL: [https://hibernate.org/orm/documentation/](https://hibernate.org/orm/documentation/)
Документация PostgreSQL 14 [Электронный ресурс]. – URL: [https://www.postgresql.org/docs/14/](https://www.postgresql.org/docs/14/)
Материалы лекций курса «Проектирование информационных систем».

## **8****. Приложения**

Приложение А. Полный листинг DDL-скрипта

-- Создание таблицы пациентов

CREATE TABLE patients (

id BIGSERIAL PRIMARY KEY,

first_name VARCHAR(100) NOT NULL,

last_name VARCHAR(100) NOT NULL,

birth_date DATE NOT NULL,

policy_number VARCHAR(20) NOT NULL UNIQUE,

phone VARCHAR(20),

email VARCHAR(255),

CONSTRAINT chk_patient_birth_date CHECK (birth_date < CURRENT_DATE)

);


-- Создание таблицы медперсонала (реализация наследования)

CREATE TABLE medical_staff (

id BIGSERIAL PRIMARY KEY,

full_name VARCHAR(150) NOT NULL,

specialization VARCHAR(100),

license_number VARCHAR(50) NOT NULL UNIQUE,

role_type CHAR(1) NOT NULL CHECK (role_type IN ('D', 'L')), -- D=Doctor, L=LabTech

department VARCHAR(100), -- Только для врачей

lab_id VARCHAR(50)       -- Только для лаборантов

);


-- Справочник препаратов

CREATE TABLE medications (

id BIGSERIAL PRIMARY KEY,

name VARCHAR(200) NOT NULL,

mnn_code VARCHAR(100) UNIQUE,

contraindications TEXT

);


-- Назначения

CREATE TABLE prescriptions (

id BIGSERIAL PRIMARY KEY,

patient_id BIGINT NOT NULL,

doctor_id BIGINT NOT NULL,

create_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

diagnosis_code VARCHAR(20),

status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',

valid_until DATE,

CONSTRAINT fk_pres_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,

CONSTRAINT fk_pres_doctor FOREIGN KEY (doctor_id) REFERENCES medical_staff(id) ON DELETE SET NULL

);


-- Элементы назначения (связь с препаратами)

CREATE TABLE prescription_items (

id BIGSERIAL PRIMARY KEY,

prescription_id BIGINT NOT NULL,

medication_id BIGINT NOT NULL,

dosage VARCHAR(50) NOT NULL,

frequency VARCHAR(50),

duration_days INT,

CONSTRAINT fk_item_pres FOREIGN KEY (prescription_id) REFERENCES prescriptions(id) ON DELETE CASCADE,

CONSTRAINT fk_item_med FOREIGN KEY (medication_id) REFERENCES medications(id) ON DELETE RESTRICT

);


-- Направления на анализы

CREATE TABLE lab_requests (

id BIGSERIAL PRIMARY KEY,

patient_id BIGINT NOT NULL,

doctor_id BIGINT NOT NULL,

request_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

priority VARCHAR(20) DEFAULT 'NORMAL',

type VARCHAR(100) NOT NULL,

CONSTRAINT fk_req_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,

CONSTRAINT fk_req_doctor FOREIGN KEY (doctor_id) REFERENCES medical_staff(id) ON DELETE SET NULL

);


-- Результаты анализов

CREATE TABLE lab_results (

id BIGSERIAL PRIMARY KEY,

request_id BIGINT NOT NULL UNIQUE,

result_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

data_value TEXT,

is_normal BOOLEAN,

comment TEXT,

CONSTRAINT fk_res_request FOREIGN KEY (request_id) REFERENCES lab_requests(id) ON DELETE CASCADE

);


-- Медицинские карты

CREATE TABLE medical_records (

id BIGSERIAL PRIMARY KEY,

patient_id BIGINT NOT NULL UNIQUE,

open_date DATE NOT NULL DEFAULT CURRENT_DATE,

close_date DATE,

summary TEXT,

CONSTRAINT fk_rec_patient FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE

);


-- Создание индексов

CREATE INDEX idx_patients_policy ON patients(policy_number);

CREATE INDEX idx_prescriptions_patient ON prescriptions(patient_id);

CREATE INDEX idx_prescriptions_date ON prescriptions(create_date);

CREATE INDEX idx_staff_role ON medical_staff(role_type);

## **Приложение Б. Код классов ****Entity**** с аннотациями**

Сущность Patient:

@Entity@Table(name = "patients")**public**** ****class** Patient {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    **private** Long id;    @Column(name = "first_name", nullable = **false**)    **private** String firstName;    @Column(name = "policy_number", unique = **true**, nullable = **false**)    **private** String policyNumber;    @OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = **true**)    **private** MedicalRecord medicalRecord;    @OneToMany(mappedBy = "patient", cascade = CascadeType.PERSIST)    **private** List<Prescription> prescriptions = **new** ArrayList<>();        // Getters, Setters, Constructors}

Сущность Prescription:

@Entity@Table(name = "prescriptions")**public**** ****class** Prescription {    @Id    @GeneratedValue(strategy = GenerationType.IDENTITY)    **private** Long id;    @ManyToOne(fetch = FetchType.LAZY)    @JoinColumn(name = "patient_id", nullable = **false**)    **private** Patient patient;    @ManyToOne(fetch = FetchType.LAZY)    @JoinColumn(name = "doctor_id")    **private** MedicalStaff doctor;    @OneToMany(mappedBy = "prescription", cascade = CascadeType.ALL, orphanRemoval = **true**)    **private** List<PrescriptionItem> items = **new** ArrayList<>();    @Column(nullable = **false**)    **private** LocalDateTime createDate;        // Getters, Setters}

### **Приложение В. Диаграмма классов в нотации UML (****PlantUML**** код)**

@startuml

' Настройка отображения кириллицы и шрифтов

skinparam defaultFontName "Arial"

skinparam monochrome false

skinparam entity {

BackgroundColor White

BorderColor Black

ArrowColor Black

}


' === СУЩНОСТИ (ТАБЛИЦЫ НА АНГЛИЙСКОМ) ===


entity patients {

*id : BIGINT <<PK>>

--

first_name : VARCHAR

last_name : VARCHAR

birth_date : DATE

policy_number : VARCHAR <<UNIQUE>>

phone : VARCHAR

email : VARCHAR

}


entity medical_staff {

*id : BIGINT <<PK>>

--

full_name : VARCHAR

specialization : VARCHAR

license_number : VARCHAR

role_type : CHAR <<Discriminator>>

department : VARCHAR

lab_id : VARCHAR

}


entity prescriptions {

*id : BIGINT <<PK>>

--

patient_id : BIGINT <<FK>>

doctor_id : BIGINT <<FK>>

create_date : TIMESTAMP

diagnosis_code : VARCHAR

status : VARCHAR

valid_until : DATE

}


entity prescription_items {

*id : BIGINT <<PK>>

--

prescription_id : BIGINT <<FK>>

medication_id : BIGINT <<FK>>

dosage : VARCHAR

frequency : VARCHAR

duration_days : INT

}


entity medications {

*id : BIGINT <<PK>>

--

name : VARCHAR

mnn_code : VARCHAR <<UNIQUE>>

contraindications : TEXT

}


entity lab_requests {

*id : BIGINT <<PK>>

--

patient_id : BIGINT <<FK>>

doctor_id : BIGINT <<FK>>

request_date : TIMESTAMP

priority : VARCHAR

type : VARCHAR

}


entity lab_results {

*id : BIGINT <<PK>>

--

request_id : BIGINT <<FK, UNIQUE>>

result_date : TIMESTAMP

data_value : TEXT

is_normal : BOOLEAN

comment : TEXT

}


entity medical_records {

*id : BIGINT <<PK>>

--

patient_id : BIGINT <<FK, UNIQUE>>

open_date : DATE

close_date : DATE

summary : TEXT

}


' === СВЯЗИ (ПОДПИСИ НА РУССКОМ) ===


' Пациент и его данные

patients ||--o{ prescriptions : "имеет назначения"

patients ||--|| medical_records : "владеет картой"

patients ||--o{ lab_requests : "имеет направления"


' Медперсонал и действия

medical_staff ||--o{ prescriptions : "создает (врач)"

medical_staff ||--o{ lab_requests : "выписывает направление (врач)"

medical_staff ||--o{ lab_results : "вносит результаты (лаборант)"


' Структура назначения

prescriptions ||--|{ prescription_items : "включает элементы"

medications ||--o{ prescription_items : "указаны в элементах"


' Лабораторный процесс

lab_requests ||--|| lab_results : "порождает результат"


' Примечания для пояснения структуры

note right of medical_staff

Реализация наследования:

одна таблица для врачей

и лаборантов.

end note


note left of prescription_items

Связующая таблица для хранения

дозировки и курса приема.

end note


note bottom of lab_results

Связь 1:1 с направлением.

Уникальный внешний ключ.

end note


@enduml

