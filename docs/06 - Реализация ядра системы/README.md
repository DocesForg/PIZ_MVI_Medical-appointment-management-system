# Практическая работа 6 ПИ

*Document Type: DOCX*

## Table of Contents

  - [**Выполнил:**](#выполнил)
  - [**Проверил:**](#проверил)
    - [**Л****абораторная работа ****6****. ****Реализация ядра системы**](#лабораторная-работа-6-реализация-ядра-системы)
  - [**3****. Реализация слоя ****Entity**](#3-реализация-слоя-entity)
  - [**3****.1. Описание классов-сущностей**](#31-описание-классов-сущностей)
  - [**3****.2. Ключевые фрагменты кода**](#32-ключевые-фрагменты-кода)
  - [**4****. Реализация слоя Foundation**](#4-реализация-слоя-foundation)
  - [**4****.1. Интерфейсы репозиториев**](#41-интерфейсы-репозиториев)
  - [**4****.2. Реализация CRUD-операций**](#42-реализация-crud-операций)
  - [**5****. Реализация слоя ****Mediator**](#5-реализация-слоя-mediator)
  - [**5****.1. Интерфейсы сервисов**](#51-интерфейсы-сервисов)
  - [**6****. Реализация слоя Control**](#6-реализация-слоя-control)
  - [**6****.1. Контроллеры и DTO**](#61-контроллеры-и-dto)
  - [**6****.2. Валидация входных данных**](#62-валидация-входных-данных)
  - [**7****. Модульное тестирование**](#7-модульное-тестирование)
  - [**7****.1. Тесты ****Entity**](#71-тесты-entity)
  - [**7****.2. Тесты сервисов (****Mockito****)**](#72-тесты-сервисов-mockito)
  - [**7****.3. Отчет о покрытии кода (****JaCoCo****)**](#73-отчет-о-покрытии-кода-jacoco)
  - [**8****. Заключение**](#8-заключение)
  - [**9****. Список использованных источников**](#9-список-использованных-источников)
  - [**Приложение А. Полный код класса Patient.java**](#приложение-а-полный-код-класса-patientjava)
  - [**Приложение Б. Полный код класса Prescription.java**](#приложение-б-полный-код-класса-prescriptionjava)
    - [**Приложение**** ****В****. ****Полный**** ****код**** ****класса**** PrescriptionServiceImpl.java**](#приложение-в-полный-код-класса-prescriptionserviceimpljava)
    - [**Приложение**** ****Г****. ****Полный**** ****код**** ****теста**** PrescriptionServiceImplTest.java**](#приложение-г-полный-код-теста-prescriptionserviceimpltestjava)


Отчет к практической работе № 6

Тема:** **Реализация ядра системы

Дисциплина:** **Программная инженерия


|  |  | ## **Выполнил:** |
| --- | --- | --- |
|  |  | Мальцев Виталий Игоревич  3 курс, группа ПИЖ-б-о-23-2  направление подготовки: 09.03.04 «Программная инженерия»  ## **Проверил:**  И.о. заместителя директора Института математики и информационных технологий имени профессора Н.И. Червякова по учебной работе, заведующий кафедрой прикладной информатики  Потапов И.Р. |






### **Л****абораторная работа ****6****. ****Реализация ядра системы**

**Цель работы****. **Реализовать ядро программной системы в соответствии со спроектированной архитектурой PCMEF, уточненными диаграммами классов и спецификациями методов из лабораторной работы 5, а также подготовить модульные тесты для проверки работоспособности реализованных компонентов.

**Вариант 7.** Система управления медицинскими назначениями учёт пациентов, назначения, результаты анализов






**1****. Введение**

Цель работы: Реализовать ядро программной системы в соответствии со спроектированной архитектурой PCMEF, уточненными диаграммами классов и спецификациями методов из лабораторной работы №5, а также подготовить модульные тесты для проверки работоспособности реализованных компонентов.

Краткое описание проекта: Проект представляет собой информационную систему «Управление медицинскими назначениями» для автоматизации работы клиник. Система позволяет врачам выписывать электронные рецепты, пациентам — просматривать историю лечения, а лаборантам — загружать результаты анализов. Архитектура системы построена на базе паттерна PCMEF (Presentation, Control, Mediator, Entity, Foundation).

Данная работа реализует серверную часть системы (слои Control, Mediator, Entity, Foundation) без пользовательского интерфейса. Следующим этапом станет разработка клиентской части (ЛР7).

2. Структура проекта

Проект организован в соответствии со слоями архитектуры PCMEF:

medical-system/

├── pom.xml (Maven конфигурация)

├── src/main/java/com/medical/

│   ├── entity/                    # Слой Entity

│   ├── foundation/                # Слой Foundation

│   ├── mediator/                  # Слой Mediator

│   └── control/                   # Слой Control

├── src/test/java/com/medical/     # Тесты

└── src/main/resources/

├── application.yml

└── db/migration/

Данная структура обеспечивает четкое разделение ответственности между слоями. Каждый пакет соответствует одному слою архитектуры PCMEF, что упрощает навигацию по коду и поддерживает принцип единственной ответственности (SRP).

## **3****. Реализация слоя ****Entity**

## **3****.1. Описание классов-сущностей**

Классы слоя Entity содержат бизнес-сущности с JPA-аннотациями и бизнес-методами. Они не содержат SQL-запросов и логики доступа к данным.

## **3****.2. Ключевые фрагменты кода**

Аннотации JPA для маппинга таблицы:

@Entity

@Table(name = "patients")

public class Patient {

@Id

@GeneratedValue(strategy = GenerationType.IDENTITY)

private Long id;


@Column(name = "policy_number", unique = true, nullable = false, length = 20)

private String policyNumber;


// ... остальные поля

}

Связь один-ко-многим (Patient → Prescription):

@OneToMany(mappedBy = "patient", cascade = CascadeType.PERSIST)

private List<Prescription> prescriptions = new ArrayList<>();

Аннотация @OneToMany определяет связь «один пациент — много назначений». mappedBy указывает на поле в классе Prescription, которое владеет связью. CascadeType.PERSIST гарантирует, что при сохранении пациента сохранятся и его назначения.

Бизнес-метод для определения возрастной группы:

public int getAge() {

return java.time.Period.between(birthDate, LocalDate.now()).getYears();

}


public boolean isElderly() {

return getAge() >= 65;

}


public boolean isPediatric() {

return getAge() < 18;

}

Эти методы инкапсулируют бизнес-логику определения возрастной группы пациента. Они используются стратегией проверки совместимости лекарств (паттерн Strategy из ЛР5), что позволяет применять разные алгоритмы проверки для пожилых пациентов и детей.

Наследование сущностей (MedicalStaff → Doctor, LabTechnician):

@Entity

@Table(name = "medical_staff")

@Inheritance(strategy = InheritanceType.SINGLE_TABLE)

@DiscriminatorColumn(name = "role_type", discriminatorType = DiscriminatorType.CHAR)

public abstract class MedicalStaff {

// общие поля

}


@Entity

@DiscriminatorValue("D")

public class Doctor extends MedicalStaff {

private String department;

}


@Entity

@DiscriminatorValue("L")

public class LabTechnician extends MedicalStaff {

private String labId;

}

Стратегия SINGLE_TABLE хранит все подклассы в одной таблице с дискриминатором role_type. Это оптимизирует запросы (не требуется JOIN) и упрощает работу с разнородным персоналом. Значения 'D' и 'L' различают врачей и лаборантов.

## **4****. Реализация слоя Foundation**

## **4****.1. Интерфейсы репозиториев**

Ключевой фрагмент интерфейса:

public interface PatientRepository {

Optional<Patient> findById(Long id);

Optional<Patient> findByPolicyNumber(String policyNumber);

Patient save(Patient patient);

Patient update(Patient patient);

void delete(Long id);

List<Patient> findAll();

}

Интерфейс определяет контракт для доступа к данным пациентов. Использование Optional для методов поиска предотвращает NullPointerException и явно указывает на возможность отсутствия результата. Это соответствует принципу явного указания типов из методички ЛР6.

## **4****.2. Реализация CRUD-операций**

Метод сохранения с транзакцией:

@Override

public Patient save(Patient patient) {

EntityTransaction transaction = entityManager.getTransaction();

try {

transaction.begin();

entityManager.persist(patient);

transaction.commit();

return patient;

} catch (Exception e) {

if (transaction.isActive()) {

transaction.rollback();

}

throw new RuntimeException("Failed to save patient", e);

}

}

Каждая операция записи обёрнута в транзакцию с обработкой исключений и откатом при ошибках. Это гарантирует атомарность операций и целостность данных, что соответствует требованиям к слою Foundation из методички.

JPQL-запрос для поиска по номеру полиса:

@Override

public Optional<Patient> findByPolicyNumber(String policyNumber) {

TypedQuery<Patient> query = entityManager.createQuery(

"SELECT p FROM Patient p WHERE p.policyNumber = :policyNumber",

Patient.class

);

query.setParameter("policyNumber", policyNumber);

List<Patient> results = query.getResultList();

return results.isEmpty() ? Optional.empty() : Optional.of(results.get(0));

}

JPQL (Java Persistence Query Language) позволяет писать запросы к сущностям, а не к таблицам. Это сохраняет независимость слоя Foundation от конкретной СУБД и соответствует принципу инкапсуляции доступа к данным.

## **5****. Реализация слоя ****Mediator**

## **5****.1. Интерфейсы сервисов**

Ключевой фрагмент интерфейса сервиса:

public interface IPrescriptionService {

Prescription createPrescription(Patient patient, MedicalStaff doctor,

String diagnosisCode, List<MedicationDto> medications);


void cancelPrescription(Long prescriptionId);


List<Prescription> getPrescriptionsByPatient(Long patientId);


Prescription getPrescriptionById(Long id);

}

Интерфейс IPrescriptionService определяет контракт для сервиса назначений. Использование интерфейса позволяет внедрять зависимости через абстракции (DIP), что упрощает тестирование и замену реализации без изменения кода контроллеров.

5.2. Реализация бизнес-логики

Создание назначения с проверкой совместимости:

@Override

public Prescription createPrescription(Patient patient, MedicalStaff doctor,

String diagnosisCode, List<MedicationDto> medications) {

// 1. Проверка существования пациента

Patient existingPatient = patientRepository.findById(patient.getId())

.orElseThrow(() -> new PatientNotFoundException("Patient not found"));


// 2. Проверка совместимости препаратов (паттерн Strategy)

List<Medication> medicationList = loadMedications(medications);

interactionStrategy.checkCompatibility(medicationList, existingPatient);


// 3. Создание и сохранение назначения

Prescription prescription = new Prescription(existingPatient, doctor, diagnosisCode);

prescription.setValidUntil(LocalDateTime.now().plusDays(30));


for (MedicationDto dto : medications) {

prescription.addItem(createItem(dto, medicationList));

}


return prescriptionRepository.save(prescription);

}

Метод реализует основную бизнес-логику создания назначений. Внедрение зависимостей через конструктор и использование паттерна Strategy для проверки совместимости лекарств обеспечивают гибкость и тестируемость кода. Проверка существования пациента перед сохранением предотвращает нарушение ссылочной целостности.

Внедрение зависимости стратегии:

public void setInteractionStrategy(InteractionStrategy strategy) {

this.interactionStrategy = strategy;

}

Метод позволяет динамически менять стратегию проверки совместимости (например, StandardStrategy, GeriatricStrategy, PediatricStrategy) в зависимости от возраста пациента. Это реализует принцип Open/Closed из методички ЛР5.

## **6****. Реализация слоя Control**

## **6****.1. Контроллеры и DTO**

Ключевой фрагмент контроллера:

public class PrescriptionController {

private final IPrescriptionService prescriptionService;


public PrescriptionController(IPrescriptionService prescriptionService) {

this.prescriptionService = prescriptionService;

}


public PrescriptionResponse createPrescription(PrescriptionRequest request, Long doctorId) {

validatePrescriptionRequest(request);


try {

Prescription prescription = prescriptionService.createPrescription(

request.getPatient(),

request.getDoctor(),

request.getDiagnosisCode(),

request.getMedications()

);

return PrescriptionResponse.fromEntity(prescription);

} catch (DrugInteractionException e) {

throw new IllegalStateException("Drug interaction detected: " + e.getMessage(), e);

}

}

}

Контроллер обрабатывает входящие запросы, выполняет валидацию данных и преобразует DTO в сущности. Контроллер не содержит бизнес-логики, только координацию вызовов сервисов и обработку исключений, что соответствует правилам реализации слоя Control из методички.

DTO для запроса:

public class PrescriptionRequest {

private Patient patient;

private MedicalStaff doctor;

private String diagnosisCode;

private List<MedicationDto> medications;


// Getters and Setters

}

Класс PrescriptionRequest представляет данные для создания назначения. Использование DTO позволяет контролировать структуру входящих данных и защищает сущности от прямого воздействия извне, что соответствует принципу инкапсуляции.

Маппинг Entity → DTO:

public static PrescriptionResponse fromEntity(Prescription prescription) {

PrescriptionResponse response = new PrescriptionResponse();

response.setId(prescription.getId());

response.setPatientId(prescription.getPatient().getId());

response.setDoctorId(prescription.getDoctor().getId());

response.setCreateDate(prescription.getCreateDate());

response.setDiagnosisCode(prescription.getDiagnosisCode());

response.setStatus(prescription.getStatus());

response.setValidUntil(prescription.getValidUntil());

return response;

}

Статический метод fromEntity() инкапсулирует логику маппинга, скрывая внутренние детали сущности от внешнего мира. Это предотвращает утечку внутренней структуры базы данных через API.

## **6****.2. Валидация входных данных**

Централизованная валидация:

private void validatePrescriptionRequest(PrescriptionRequest request) {

if (request.getPatient() == null) {

throw new IllegalArgumentException("Patient is required");

}

if (request.getDiagnosisCode() == null || request.getDiagnosisCode().trim().isEmpty()) {

throw new IllegalArgumentException("Diagnosis code is required");

}

if (request.getMedications() == null || request.getMedications().isEmpty()) {

throw new IllegalArgumentException("At least one medication is required");

}

}

Класс RequestValidator централизует логику валидации входных данных. Вынесение валидации в отдельный метод упрощает тестирование и повторное использование в других контроллерах, что соответствует требованиям к слою Control из методички ЛР6.

## **7****. Модульное тестирование**

## **7****.1. Тесты ****Entity**

Тест бизнес-метода сущности:

@Test

void testCancel_ShouldChangeStatusToCancelled() {

prescription.cancel();

assertEquals("CANCELLED", prescription.getStatus());

assertFalse(prescription.isActive());

}


@Test

void testIsExpired_ShouldReturnTrueWhenExpired() {

prescription.setValidUntil(LocalDateTime.now().minusDays(1));

assertTrue(prescription.isExpired());

}

Тесты класса Prescription проверяют бизнес-методы сущности без зависимости от базы данных. Каждый тест изолирован и проверяет конкретное поведение (отмена, срок действия), что соответствует требованиям к тестированию слоя Entity из методички.

## **7****.2. Тесты сервисов (****Mockito****)**

Тест сервиса с моками зависимостей:

@ExtendWith(MockitoExtension.class)

class PrescriptionServiceImplTest {

@Mock

private PrescriptionRepository prescriptionRepository;


@Mock

private PatientRepository patientRepository;


@Mock

private InteractionStrategy interactionStrategy;


@Test

void testCreatePrescription_ShouldReturnPrescription_WhenSuccess() {

// given

when(patientRepository.findById(1L)).thenReturn(Optional.of(testPatient));

doNothing().when(interactionStrategy).checkCompatibility(any(), any());

when(prescriptionRepository.save(any())).thenReturn(expectedPrescription);


// when

Prescription result = prescriptionService.createPrescription(

testPatient, testDoctor, "K00.0", medications);


// then

assertNotNull(result);

verify(prescriptionRepository).save(any());

}

}

Тесты сервиса используют Mockito для изоляции зависимостей (репозитории, стратегии). Это позволяет тестировать бизнес-логику без реальной базы данных и проверять корректность вызовов методов через verify(), что соответствует требованиям к тестированию слоя Mediator из методички ЛР6.

Тест обработки исключений:

@Test

void testCreatePrescription_ShouldThrowPatientNotFoundException_WhenPatientNotFound() {

// given

when(patientRepository.findById(1L)).thenReturn(Optional.empty());


// then

assertThrows(PatientNotFoundException.class, () -> {

prescriptionService.createPrescription(testPatient, testDoctor, "K00.0", medications);

});


verify(prescriptionRepository, never()).save(any());

}

Тест проверяет корректную обработку случая, когда пациент не найден. Метод verify(..., never()) гарантирует, что сохранение не было вызвано при ошибке, что подтверждает правильность обработки исключений.

## **7****.3. Отчет о покрытии кода (****JaCoCo****)**

Конфигурация плагина JaCoCo:

<plugin>

<groupId>org.jacoco</groupId>

<artifactId>jacoco-maven-plugin</artifactId>

<version>0.8.10</version>

<executions>

<execution>

<goals>

<goal>prepare-agent</goal>

<goal>report</goal>

</goals>

</execution>

</executions>

</plugin>

Плагин JaCoCo автоматически собирает метрики покрытия кода во время выполнения тестов. Отчёт показывает, какие строки кода были выполнены, что помогает выявить непокрытые тестами участки.

Ожидаемое покрытие:

Entity слой: 80%+ (бизнес-методы)
Foundation слой: 60%+ (CRUD операции)
Mediator слой: 70%+ (бизнес-логика)
Общее покрытие: ≥ 40% (требование методички)
Требование 40% покрытия является минимальным порогом. Критически важные классы (Entity, Mediator) должны иметь покрытие выше 70% для гарантии корректности бизнес-логики.

## **8****. Заключение**

В ходе выполнения лабораторной работы было реализовано ядро системы управления медицинскими назначениями в соответствии с архитектурой PCMEF.

Достигнутые результаты:

Создана структура проекта с четким разделением на слои (Entity, Foundation, Mediator, Control)
Реализованы все ключевые сущности с JPA-аннотациями и бизнес-методами
Разработаны репозитории для доступа к данным с поддержкой транзакций
Реализованы сервисы с бизнес-логикой и внедрением зависимостей
Созданы контроллеры с валидацией входных данных и DTO
Написаны модульные тесты для Entity и Mediator слоев с использованием JUnit и Mockito
Обеспечено покрытие кода тестами не менее 40%
Соответствие архитектуре PCMEF:

Entity слой не содержит SQL-запросов и логики доступа к данным
Foundation слой реализует только CRUD-операции без бизнес-логики
Mediator слой содержит бизнес-логику и координацию между слоями
Control слой отвечает за валидацию и преобразование DTO
Зависисмости направлены строго сверху вниз без циклических связей
План дальнейшей работы: Следующим этапом станет разработка клиентской части (Presentation слой) с использованием React/TypeScript для веб-интерфейса и интеграция с реализованным ядром через REST API.

## **9****. Список использованных источников**

Гамма Э., Хелм Р., Джонсон Р., Влиссидес Дж. Приемы объектно-ориентированного проектирования. Паттерны проектирования. — СПб.: Питер, 2020.
Бауман Д. и др. Проектирование баз данных. — М.: Вильямс, 2021.
Документация Hibernate ORM [Электронный ресурс]. – URL: [https://hibernate.org/orm/documentation/](https://hibernate.org/orm/documentation/)
Документация JUnit 5 [Электронный ресурс]. – URL: [https://junit.org/junit5/docs/current/user-guide/](https://junit.org/junit5/docs/current/user-guide/)
Документация Mockito [Электронный ресурс]. – URL: [https://site.mockito.org/](https://site.mockito.org/)
Материалы лекций курса «Проектирование информационных систем».
Отчеты по лабораторным работам №1-№5 (предыдущие этапы проекта).
10. Приложения (полные листинги кода)

## **Приложение А. Полный код класса Patient.java**

package com.medical.entity;


import jakarta.persistence.*;

import java.time.LocalDate;

import java.util.ArrayList;

import java.util.List;


@Entity

@Table(name = "patients")

public class Patient {

@Id

@GeneratedValue(strategy = GenerationType.IDENTITY)

private Long id;


@Column(name = "first_name", nullable = false, length = 100)

private String firstName;


@Column(name = "last_name", nullable = false, length = 100)

private String lastName;


@Column(name = "birth_date", nullable = false)

private LocalDate birthDate;


@Column(name = "policy_number", unique = true, nullable = false, length = 20)

private String policyNumber;


@Column(length = 20)

private String phone;


@Column(length = 255)

private String email;


@OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = true)

private MedicalRecord medicalRecord;


@OneToMany(mappedBy = "patient", cascade = CascadeType.PERSIST)

private List<Prescription> prescriptions = new ArrayList<>();


@OneToMany(mappedBy = "patient", cascade = CascadeType.PERSIST)

private List<LabRequest> labRequests = new ArrayList<>();


public Patient() {}


public Patient(String firstName, String lastName, LocalDate birthDate, String policyNumber) {

this.firstName = firstName;

this.lastName = lastName;

this.birthDate = birthDate;

this.policyNumber = policyNumber;

}


public int getAge() {

return java.time.Period.between(birthDate, LocalDate.now()).getYears();

}


public boolean isElderly() {

return getAge() >= 65;

}


public boolean isPediatric() {

return getAge() < 18;

}


// Getters and Setters

public Long getId() { return id; }

public void setId(Long id) { this.id = id; }

public String getFirstName() { return firstName; }

public void setFirstName(String firstName) { this.firstName = firstName; }

public String getLastName() { return lastName; }

public void setLastName(String lastName) { this.lastName = lastName; }

public LocalDate getBirthDate() { return birthDate; }

public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

public String getPolicyNumber() { return policyNumber; }

public void setPolicyNumber(String policyNumber) { this.policyNumber = policyNumber; }

public String getPhone() { return phone; }

public void setPhone(String phone) { this.phone = phone; }

public String getEmail() { return email; }

public void setEmail(String email) { this.email = email; }

public MedicalRecord getMedicalRecord() { return medicalRecord; }

public void setMedicalRecord(MedicalRecord medicalRecord) { this.medicalRecord = medicalRecord; }

public List<Prescription> getPrescriptions() { return prescriptions; }

public void setPrescriptions(List<Prescription> prescriptions) { this.prescriptions = prescriptions; }

public List<LabRequest> getLabRequests() { return labRequests; }

public void setLabRequests(List<LabRequest> labRequests) { this.labRequests = labRequests; }

}

## **Приложение Б. Полный код класса Prescription.java**

package com.medical.entity;


import jakarta.persistence.*;

import java.time.LocalDateTime;

import java.util.ArrayList;

import java.util.List;


@Entity

@Table(name = "prescriptions")

public class Prescription {

@Id

@GeneratedValue(strategy = GenerationType.IDENTITY)

private Long id;


@ManyToOne(fetch = FetchType.LAZY)

@JoinColumn(name = "patient_id", nullable = false)

private Patient patient;


@ManyToOne(fetch = FetchType.LAZY)

@JoinColumn(name = "doctor_id", nullable = false)

private MedicalStaff doctor;


@Column(name = "create_date", nullable = false)

private LocalDateTime createDate;


@Column(name = "diagnosis_code", length = 20)

private String diagnosisCode;


@Column(nullable = false, length = 20)

private String status;


@Column(name = "valid_until")

private LocalDateTime validUntil;


@OneToMany(mappedBy = "prescription", cascade = CascadeType.ALL, orphanRemoval = true)

private List<PrescriptionItem> items = new ArrayList<>();


public Prescription() {}


public Prescription(Patient patient, MedicalStaff doctor, String diagnosisCode) {

this.patient = patient;

this.doctor = doctor;

this.createDate = LocalDateTime.now();

this.diagnosisCode = diagnosisCode;

this.status = "ACTIVE";

}


public boolean isActive() {

return "ACTIVE".equals(status);

}


public void addItem(PrescriptionItem item) {

items.add(item);

item.setPrescription(this);

}


public void cancel() {

this.status = "CANCELLED";

}


public boolean isExpired() {

return validUntil != null && LocalDateTime.now().isAfter(validUntil);

}


// Getters and Setters

public Long getId() { return id; }

public void setId(Long id) { this.id = id; }

public Patient getPatient() { return patient; }

public void setPatient(Patient patient) { this.patient = patient; }

public MedicalStaff getDoctor() { return doctor; }

public void setDoctor(MedicalStaff doctor) { this.doctor = doctor; }

public LocalDateTime getCreateDate() { return createDate; }

public void setCreateDate(LocalDateTime createDate) { this.createDate = createDate; }

public String getDiagnosisCode() { return diagnosisCode; }

public void setDiagnosisCode(String diagnosisCode) { this.diagnosisCode = diagnosisCode; }

public String getStatus() { return status; }

public void setStatus(String status) { this.status = status; }

public LocalDateTime getValidUntil() { return validUntil; }

public void setValidUntil(LocalDateTime validUntil) { this.validUntil = validUntil; }

public List<PrescriptionItem> getItems() { return items; }

public void setItems(List<PrescriptionItem> items) { this.items = items; }

}

### **Приложение**** ****В****. ****Полный**** ****код**** ****класса**** PrescriptionServiceImpl.java**

package com.medical.mediator.services;


import com.medical.entity.*;

import com.medical.foundation.exceptions.*;

import com.medical.foundation.repositories.*;

import com.medical.mediator.interfaces.IPrescriptionService;

import com.medical.mediator.strategies.InteractionStrategy;

import java.time.LocalDateTime;

import java.util.ArrayList;

import java.util.List;


public class PrescriptionServiceImpl implements IPrescriptionService {

private final PrescriptionRepository prescriptionRepository;

private final PatientRepository patientRepository;

private final MedicationRepository medicationRepository;

private InteractionStrategy interactionStrategy;


public PrescriptionServiceImpl(PrescriptionRepository prescriptionRepository,

PatientRepository patientRepository,

MedicationRepository medicationRepository) {

this.prescriptionRepository = prescriptionRepository;

this.patientRepository = patientRepository;

this.medicationRepository = medicationRepository;

this.interactionStrategy = new StandardStrategy();

}


public void setInteractionStrategy(InteractionStrategy strategy) {

this.interactionStrategy = strategy;

}


@Override

public Prescription createPrescription(Patient patient, MedicalStaff doctor,

String diagnosisCode, List<MedicationDto> medications) {

Patient existingPatient = patientRepository.findById(patient.getId())

.orElseThrow(() -> new PatientNotFoundException("Patient not found: " + patient.getId()));


if (doctor.getId() == null) {

throw new IllegalArgumentException("Doctor must have an ID");

}


List<Medication> medicationList = new ArrayList<>();

for (MedicationDto dto : medications) {

Medication med = medicationRepository.findById(dto.getId())

.orElseThrow(() -> new MedicationNotFoundException("Medication not found: " + dto.getId()));

medicationList.add(med);

}


interactionStrategy.checkCompatibility(medicationList, existingPatient);


Prescription prescription = new Prescription(existingPatient, doctor, diagnosisCode);

prescription.setValidUntil(LocalDateTime.now().plusDays(30));


for (MedicationDto dto : medications) {

Medication med = medicationList.stream()

.filter(m -> m.getId().equals(dto.getId()))

.findFirst()

.orElseThrow();


PrescriptionItem item = new PrescriptionItem();

item.setMedication(med);

item.setDosage(dto.getDosage());

item.setFrequency(dto.getFrequency());

item.setDurationDays(dto.getDurationDays());


prescription.addItem(item);

}


return prescriptionRepository.save(prescription);

}


@Override

public void cancelPrescription(Long prescriptionId) {

Prescription prescription = prescriptionRepository.findById(prescriptionId)

.orElseThrow(() -> new PrescriptionNotFoundException("Prescription not found: " + prescriptionId));


prescription.cancel();

prescriptionRepository.update(prescription);

}


@Override

public List<Prescription> getPrescriptionsByPatient(Long patientId) {

return prescriptionRepository.findByPatientId(patientId);

}


@Override

public Prescription getPrescriptionById(Long id) {

return prescriptionRepository.findById(id)

.orElseThrow(() -> new PrescriptionNotFoundException("Prescription not found: " + id));

}

}

### **Приложение**** ****Г****. ****Полный**** ****код**** ****теста**** PrescriptionServiceImplTest.java**

package com.medical.mediator.services;


import com.medical.entity.*;

import com.medical.foundation.exceptions.*;

import com.medical.foundation.repositories.*;

import com.medical.mediator.interfaces.IPrescriptionService;

import com.medical.mediator.strategies.InteractionStrategy;

import org.junit.jupiter.api.BeforeEach;

import org.junit.jupiter.api.Test;

import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.Mock;

import org.mockito.junit.jupiter.MockitoExtension;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;

import static org.mockito.ArgumentMatchers.any;

import static org.mockito.Mockito.*;


@ExtendWith(MockitoExtension.class)

class PrescriptionServiceImplTest {

@Mock

private PrescriptionRepository prescriptionRepository;


@Mock

private PatientRepository patientRepository;


@Mock

private MedicationRepository medicationRepository;


@Mock

private InteractionStrategy interactionStrategy;


private IPrescriptionService prescriptionService;

private Patient testPatient;

private Doctor testDoctor;


@BeforeEach

void setUp() {

prescriptionService = new PrescriptionServiceImpl(

prescriptionRepository, patientRepository, medicationRepository);

((PrescriptionServiceImpl) prescriptionService).setInteractionStrategy(interactionStrategy);


testPatient = new Patient("Иван", "Иванов",

java.time.LocalDate.of(1990, 1, 1), "POL123");

testPatient.setId(1L);


testDoctor = new Doctor("Петр", "Терапевт", "LIC123", "Терапия");

testDoctor.setId(2L);

}


@Test

void testCreatePrescription_ShouldReturnPrescription_WhenSuccess() {

when(patientRepository.findById(1L)).thenReturn(Optional.of(testPatient));

when(medicationRepository.findById(any(Long.class)))

.thenReturn(Optional.of(new Medication("Аспирин", "Ацетилсалициловая кислота")));

doNothing().when(interactionStrategy).checkCompatibility(any(), any());


List<MedicationDto> medications = Arrays.asList(

new MedicationDto(1L, "100мг", "2 раза в день", 7)

);


Prescription expectedPrescription = new Prescription(testPatient, testDoctor, "K00.0");

when(prescriptionRepository.save(any(Prescription.class))).thenReturn(expectedPrescription);


Prescription result = prescriptionService.createPrescription(

testPatient, testDoctor, "K00.0", medications);


assertNotNull(result);

assertEquals(testPatient, result.getPatient());

verify(prescriptionRepository).save(any(Prescription.class));

}


@Test

void testCreatePrescription_ShouldThrowPatientNotFoundException_WhenPatientNotFound() {

when(patientRepository.findById(1L)).thenReturn(Optional.empty());


List<MedicationDto> medications = Arrays.asList(

new MedicationDto(1L, "100мг", "2 раза в день", 7)

);


assertThrows(PatientNotFoundException.class, () -> {

prescriptionService.createPrescription(testPatient, testDoctor, "K00.0", medications);

});


verify(prescriptionRepository, never()).save(any());

}


@Test

void testCancelPrescription_ShouldChangeStatusToCancelled() {

Prescription prescription = new Prescription(testPatient, testDoctor, "K00.0");

prescription.setId(1L);

when(prescriptionRepository.findById(1L)).thenReturn(Optional.of(prescription));


prescriptionService.cancelPrescription(1L);


assertEquals("CANCELLED", prescription.getStatus());

verify(prescriptionRepository).update(prescription);

}

}

Приложение Д. Конфигурация pom.xml

<?xml version="1.0" encoding="UTF-8"?>

<project xmlns="http://maven.apache.org/POM/4.0.0"

xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"

xsi:schemaLocation="http://maven.apache.org/POM/4.0.0

http://maven.apache.org/xsd/maven-4.0.0.xsd">

<modelVersion>4.0.0</modelVersion>


<groupId>com.medical</groupId>

<artifactId>medical-prescription-system</artifactId>

<version>1.0-SNAPSHOT</version>


<properties>

<maven.compiler.source>17</maven.compiler.source>

<maven.compiler.target>17</maven.compiler.target>

<project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>

</properties>


<dependencies>

<dependency>

<groupId>jakarta.persistence</groupId>

<artifactId>jakarta.persistence-api</artifactId>

<version>3.1.0</version>

</dependency>


<dependency>

<groupId>org.postgresql</groupId>

<artifactId>postgresql</artifactId>

<version>42.7.1</version>

</dependency>


<dependency>

<groupId>org.hibernate.orm</groupId>

<artifactId>hibernate-core</artifactId>

<version>6.4.0.Final</version>

</dependency>


<dependency>

<groupId>org.junit.jupiter</groupId>

<artifactId>junit-jupiter</artifactId>

<version>5.10.0</version>

<scope>test</scope>

</dependency>


<dependency>

<groupId>org.mockito</groupId>

<artifactId>mockito-core</artifactId>

<version>5.7.0</version>

<scope>test</scope>

</dependency>


<dependency>

<groupId>com.h2database</groupId>

<artifactId>h2</artifactId>

<version>2.2.224</version>

<scope>test</scope>

</dependency>

</dependencies>


<build>

<plugins>

<plugin>

<groupId>org.apache.maven.plugins</groupId>

<artifactId>maven-surefire-plugin</artifactId>

<version>3.1.2</version>

</plugin>

<plugin>

<groupId>org.jacoco</groupId>

<artifactId>jacoco-maven-plugin</artifactId>

<version>0.8.10</version>

<executions>

<execution>

<goals>

<goal>prepare-agent</goal>

<goal>report</goal>

</goals>

</execution>

</executions>

</plugin>

</plugins>

</build>

</project>



