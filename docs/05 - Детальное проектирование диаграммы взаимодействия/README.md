# Практическая работа 5 ПИ

*Document Type: DOCX*

## Table of Contents

  - [**Выполнил:**](#выполнил)
  - [**Проверил:**](#проверил)
    - [**Л****абораторная работа ****5****. ****Детальное проектирование диаграммы взаимодействия**](#лабораторная-работа-5-детальное-проектирование-диаграммы-взаимодействия)
  - [**1****. Введение**](#1-введение)
    - [Цель работы****](#цель-работы)
    - [Краткое описание проекта](#краткое-описание-проекта)
  - [****](#)
  - [**2****. Выбор сценариев для детализации**](#2-выбор-сценариев-для-детализации)
  - [**UC-001**](#uc-001)
  - [**Создание**** ****медицинского**** ****назначения**](#создание-медицинского-назначения)
  - [**UC-002**](#uc-002)
  - [**Регистрация**** ****результатов**** ****анализов**](#регистрация-результатов-анализов)
  - [**UC-003**](#uc-003)
    - [**Просмотр**** ****истории**** ****болезни**** (****Пациент****)**](#просмотр-истории-болезни-пациент)
  - [****](#)
  - [**3****. Диаграммы последовательности**](#3-диаграммы-последовательности)
    - [**3****.1. Диаграмма для сценария 1: Создание медицинского назначения**](#31-диаграмма-для-сценария-1-создание-медицинского-назначения)
    - [Описание](#описание)
  - [**Ключевые моменты диаграммы:**](#ключевые-моменты-диаграммы)
    - [Presentation](#presentation)
    - [Control](#control)
    - [Mediator](#mediator)
    - [Entity****](#entity)
    - [Foundation](#foundation)
    - [Alt****-блок](#alt-блок)
  - [**PrescriptionUI**](#prescriptionui)
  - [**PrescriptionController**](#prescriptioncontroller)
  - [**PrescriptionService**](#prescriptionservice)
  - [**DrugInteractionStrategy**](#druginteractionstrategy)
  - [**PrescriptionRepository**](#prescriptionrepository)
  - [**ExternalDrugDB**](#externaldrugdb)
    - [**3****.2. Диаграмма для сценария 2: Регистрация результатов анализов**](#32-диаграмма-для-сценария-2-регистрация-результатов-анализов)
    - [Описание](#описание)
  - [**Ключевые моменты диаграммы:**](#ключевые-моменты-диаграммы)
  - [**LabResultUI**](#labresultui)
  - [**LabResultController**](#labresultcontroller)
  - [**LabResultService**](#labresultservice)
  - [**LabRequestRepository**](#labrequestrepository)
  - [**LabResultRepository**](#labresultrepository)
  - [**NotificationService**](#notificationservice)
    - [**3****.3. Диаграмма для сценария 3: Просмотр истории болезни**](#33-диаграмма-для-сценария-3-просмотр-истории-болезни)
    - [Описание](#описание)
  - [**Ключевые моменты диаграммы:**](#ключевые-моменты-диаграммы)
  - [**PatientAppUI**](#patientappui)
  - [**MedicalRecordController**](#medicalrecordcontroller)
  - [**MedicalRecordFacade**](#medicalrecordfacade)
  - [**VisitRepository**](#visitrepository)
  - [**PrescriptionRepository**](#prescriptionrepository)
  - [**LabResultRepository**](#labresultrepository)
  - [**MedicalRecordFacade**](#medicalrecordfacade)
  - [****](#)
  - [**4****. Уточненная диаграмма классов проектирования**](#4-уточненная-диаграмма-классов-проектирования)
  - [**Основные**** ****изменения****:**](#основные-изменения)
  - [****](#)
  - [**5****. Спецификация ключевых методов (****JavaDoc****)**](#5-спецификация-ключевых-методов-javadoc)
    - [**5****.1. ****PrescriptionService**** (****Mediator**** Layer)**](#51-prescriptionservice-mediator-layer)
    - [**5****.2. ****LabResultService**** (****Mediator**** Layer)**](#52-labresultservice-mediator-layer)
    - [**5****.3. ****MedicalRecordFacade**** (****Mediator**** Layer)**](#53-medicalrecordfacade-mediator-layer)
  - [****](#)
  - [**6****. Применение паттернов ****GoF**](#6-применение-паттернов-gof)
  - [**6****.1. Паттерн Strategy (Стратегия)**](#61-паттерн-strategy-стратегия)
    - [Задача](#задача)
    - [Решение****](#решение)
    - [Обоснование****](#обоснование)
  - [**Пример**** ****кода****:**](#пример-кода)
  - [**6****.2. Паттерн Observer (Наблюдатель)**](#62-паттерн-observer-наблюдатель)
    - [Задача](#задача)
    - [Решение](#решение)
    - [Обоснование****](#обоснование)
  - [**Пример кода:**](#пример-кода)
    - [**6****.3. Паттерн Factory ****Method**** (Фабричный метод)**](#63-паттерн-factory-method-фабричный-метод)
    - [Задача](#задача)
    - [Решение](#решение)
    - [Обоснование****](#обоснование)
  - [**Пример**** ****кода****:**](#пример-кода)
  - [****](#)
  - [**7****. Заключение**](#7-заключение)
  - [**8****. Список использованных источников**](#8-список-использованных-источников)
  - [****](#)
  - [**9****. Приложения (Исходный код ****PlantUML****)**](#9-приложения-исходный-код-plantuml)
    - [**Приложение А. Диаграмма последовательности: Создание назначения (UC-001)**](#приложение-а-диаграмма-последовательности-создание-назначения-uc-001)
    - [**Приложение Б. Диаграмма последовательности: Регистрация результатов (UC-002)**](#приложение-б-диаграмма-последовательности-регистрация-результатов-uc-002)
    - [**Приложение В. Диаграмма последовательности: Просмотр истории (UC-003)**](#приложение-в-диаграмма-последовательности-просмотр-истории-uc-003)
  - [**Приложение Г. Уточненная диаграмма классов (Фрагмент)**](#приложение-г-уточненная-диаграмма-классов-фрагмент)



Отчет к практической работе № 5

Тема:** **Детальное проектирование диаграммы взаимодействия

Дисциплина:** **Программная инженерия


|  |  | ## **Выполнил:** |
| --- | --- | --- |
|  |  | Мальцев Виталий Игоревич  3 курс, группа ПИЖ-б-о-23-2  направление подготовки: 09.03.04 «Программная инженерия»  ## **Проверил:**  И.о. заместителя директора Института математики и информационных технологий имени профессора Н.И. Червякова по учебной работе, заведующий кафедрой прикладной информатики  Потапов И.Р. |



### **Л****абораторная работа ****5****. ****Детальное проектирование диаграммы взаимодействия**

**Цель работы****. **Освоить методику детального проектирования поведения программной системы путем построения диаграмм взаимодействия (sequence diagrams) для ключевых сценариев использования, уточнения структуры классов и применения паттернов проектирования GoF в контексте архитектуры PCMEF.** **

**Вариант 7.** Система управления медицинскими назначениями учёт пациентов, назначения, результаты анализов







## **1****. Введение**

### Цель работы****

Освоить методику детального проектирования поведения программной системы путем построения диаграмм взаимодействия (Sequence Diagrams) для ключевых сценариев использования, уточнения структуры классов и применения паттернов проектирования GoF в контексте архитектуры PCMEF.

### Краткое описание проекта

Проект «Система управления медицинскими назначениями» представляет собой информационную систему для автоматизации работы клиник. Она позволяет врачам выписывать электронные рецепты, пациентам — просматривать историю лечения, а лаборантам — загружать результаты анализов. Система интегрируется с внешними сервисами (ЕГИСЗ, справочники лекарств) и обеспечивает безопасность данных в соответствии с ФЗ-152. Архитектура системы построена на базе паттерна PCMEF (Presentation, Control, Mediator, Entity, Foundation).

Данная работа является связующим звеном между архитектурным проектированием (ЛР3-ЛР4) и будущей реализацией кода (ЛР6), отвечая на вопрос «как система работает» на уровне взаимодействия объектов.

## ****

## **2****. Выбор сценариев для детализации**

Для детального проектирования были выбраны три ключевых сценария использования из Лабораторной работы №2. Критериями выбора послужили: сложность бизнес-логики, количество задействованных слоев архитектуры PCMEF и критическая важность для бизнеса.

| UC ID | Название сценария | Почему выбран (Обоснование) | Задействованные слои PCMEF |
| --- | --- | --- | --- |
| ## **UC-001** | ## **Создание**** ****медицинского**** ****назначения** | Самый сложный сценарий: включает валидацию, проверку совместимости лекарств (бизнес-логика), работу со справочниками (Mediator) и сохранение агрегата (Foundation). | P → C → M → E → F |
| ## **UC-002** | ## **Регистрация**** ****результатов**** ****анализов** | Демонстрирует взаимодействие с внешними данными, изменение состояния сущности LabRequest и запуск асинхронных процессов (уведомления). | P → C → M → E → F |
| ## **UC-003** | ### **Просмотр**** ****истории**** ****болезни**** (****Пациент****)** | Сценарий с интенсивным чтением данных (Read-heavy), требующий эффективной сборки агрегатов из нескольких таблиц и фильтрации доступа. | P → C → M → E → F |




## ****

## **3****. Диаграммы последовательности**

### **3****.1. Диаграмма для сценария 1: Создание медицинского назначения**

### Описание

Врач формирует новое назначение, добавляя препараты. Система проверяет наличие противопоказаний и сохраняет документ.

## **Ключевые моменты диаграммы:**

### Presentation

PrescriptionUI собирает данные формы.

### Control

PrescriptionController принимает DTO и вызывает сервис.

### Mediator

DrugInteractionService (паттерн Strategy) проверяет совместимость через внешний справочник.

### Entity****

Объект Prescription инкапсулирует логику добавления элементов.

### Foundation

PrescriptionRepository сохраняет агрегат в БД.

### Alt****-блок

Обрабатывает ситуацию «Обнаружена несовместимость препаратов», прерывая транзакцию.

| Класс | Метод | Параметры | Возвращаемое значение | Откуда вызван |
| --- | --- | --- | --- | --- |
| ## **PrescriptionUI** | submitPrescription | prescriptionDto, doctorId | void | Врач (Actor) |
| ## **PrescriptionController** | createPrescription | PrescriptionDto dto, Long doctorId | PrescriptionDto | PrescriptionUI |
| ## **PrescriptionService** | createPrescription | PrescriptionDto dto, Long doctorId | Prescription | PrescriptionController |
| ## **DrugInteractionStrategy** | checkCompatibility | List<Medication> medications | void (или бросает исключение) | PrescriptionService |
| **Prescription** (Entity) | addItem | PrescriptionItem item | void | PrescriptionService |
| ## **PrescriptionRepository** | save | Prescription prescription | Prescription | PrescriptionService |
| ## **ExternalDrugDB** | getMedicationDetails | List<Long> medicationIds | List<Medication> | PrescriptionService |




**![image_001_spd2m_image1.png](images/image_001_spd2m_image1.png)

*Рисунок ********1**** - Сценарий 1*

### **3****.2. Диаграмма для сценария 2: Регистрация результатов анализов**

### Описание

Лаборант загружает результаты анализа. Система обновляет статус направления и уведомляет врача и пациента.

## **Ключевые моменты диаграммы:**

Используется паттерн **Observer**: после сохранения результата сущность LabResult инициирует событие, которое рассылают уведомления (NotificationService).
Демонстрируется изменение состояния сущности LabRequest (из «В работе» в «Выполнено»).
Показана обработка исключения, если результат загружается для закрытого направления.
| Класс | Метод | Параметры | Возвращаемое значение | Откуда вызван |
| --- | --- | --- | --- | --- |
| ## **LabResultUI** | uploadResults | requestId, resultDataMap | void | Лаборант (Actor) |
| ## **LabResultController** | submitResults | Long requestId, Map<String, Object> data, Long techId | LabResultDto | LabResultUI |
| ## **LabResultService** | submitResults | Long requestId, Map<String, Object> data, Long techId | LabResult | LabResultController |
| ## **LabRequestRepository** | findById | Long id | Optional<LabRequest> | LabResultService |
| **LabRequest** (Entity) | close | - | void | LabResultService |
| ## **LabResultRepository** | save | LabResult result | LabResult | LabResultService |
| ## **NotificationService** | onResultReady | LabResult result | void | LabResultService (Observer) |



![image_002_spd2m_image2.png](images/image_002_spd2m_image2.png)
*Рисунок ********2**** - Сценарий 2*

### **3****.3. Диаграмма для сценария 3: Просмотр истории болезни**

### Описание

Пациент запрашивает свою медицинскую карту. Система собирает данные из разных таблиц (назначения, анализы, визиты) и формирует сводный ответ.

## **Ключевые моменты диаграммы:**

Демонстрирует работу **Facade** в слое Mediator (MedicalRecordFacade), который скрывает сложность сбора данных из нескольких репозиториев.
Показана проверка прав доступа (владелец карты vs посторонний).
Цикл loop для обработки списка визитов и форматирования данных для UI.
| Класс | Метод | Параметры | Возвращаемое значение | Откуда вызван |
| --- | --- | --- | --- | --- |
| ## **PatientAppUI** | loadMedicalHistory | patientId | void | Пациент (Actor) |
| ## **MedicalRecordController** | getMedicalRecord | Long patientId, Long viewerId | MedicalRecordSummaryDto | PatientAppUI |
| ## **MedicalRecordFacade** | getFullRecord | Long patientId, Long viewerId, DateRange range | MedicalRecordSummaryDto | MedicalRecordController |
| ## **VisitRepository** | findByPatientId | Long patientId | List<Visit> | MedicalRecordFacade |
| ## **PrescriptionRepository** | findActiveByPatient | Long patientId | List<Prescription> | MedicalRecordFacade |
| ## **LabResultRepository** | findCompletedByPatient | Long patientId | List<LabResult> | MedicalRecordFacade |
| ## **MedicalRecordFacade** | aggregateData | List<Visit>, List<Prescription>, List<LabResult> | MedicalRecordSummaryDto | MedicalRecordFacade (внутренний вызов) |



![image_003_spd2m_image3.png](images/image_003_spd2m_image3.png)
*Рисунок ********3**** - Сценарий 3*

## ****

## **4****. Уточненная диаграмма классов проектирования**

На основе построенных диаграмм последовательности исходная модель классов (из ЛР2-ЛР4) была уточнена:

Выделены интерфейсы для сервисов слоя Mediator (IDrugInteractionService, INotificationService).
Добавлены методы-фабрики и стратегии.
Уточнены сигнатуры методов контроллеров (добавлены DTO).
Введены классы-наблюдатели для системы уведомлений.
## **Основные**** ****изменения****:**

Класс Prescription дополнен методом validateCompatibility().
Класс LabResult реализует интерфейс ObservableEvent.
Появился класс MedicalRecordFacade для агрегации данных.
![image_004_spd2m_image4.png](images/image_004_spd2m_image4.png)
*Рисунок ********4**** - Уточненная диаграмма классов проектирования*

## ****

## **5****. Спецификация ключевых методов (****JavaDoc****)**

Ниже приведена спецификация ключевых методов, выявленных в ходе детального проектирования.

### **5****.1. ****PrescriptionService**** (****Mediator**** Layer)**

/** * Создает новое медицинское назначение для пациента. * Выполняет проверку совместимости препаратов перед сохранением. * * @param prescriptionDto DTO содержащее данные назначения (ID пациента, список препаратов, диагноз) * @param doctorId ID врача, создающего назначение * @return Сохраненный объект Prescription с присвоенным ID * @throws DrugInteractionException если обнаружена несовместимость препаратов * @throws PatientNotFoundException если пациент с указанным ID не найден * @throws AccessDeniedException если врач не имеет права выписывать рецепты */public Prescription createPrescription(PrescriptionDto prescriptionDto, Long doctorId);

### **5****.2. ****LabResultService**** (****Mediator**** Layer)**

/** * Регистрирует результаты лабораторного исследования. * Обновляет статус направления и инициирует отправку уведомлений. * * @param requestId ID направления на анализ * @param resultData Данные результатов (ключ-значение или файл) * @param technicianId ID лаборанта, внесшего данные * @return Объект LabResult с датой регистрации * @throws RequestClosedException если направление уже закрыто или отменено * @throws InvalidDataFormatException если формат данных не соответствует типу анализа */public LabResult submitResults(Long requestId, Map<String, Object> resultData, Long technicianId);

### **5****.3. ****MedicalRecordFacade**** (****Mediator**** Layer)**

/** * Формирует полную сводку медицинской карты пациента. * Агрегирует данные о визитах, назначениях и результатах анализов. * * @param patientId ID пациента * @param userId ID пользователя, запрашивающего данные (для проверки прав) * @param dateRange Период выборки (опционально) * @return Объект MedicalRecordSummary содержащий отсортированную историю * @throws AccessDeniedException если пользователь не является владельцем карты или врачом пациента */public MedicalRecordSummary getFullRecord(Long patientId, Long userId, DateRange dateRange);

## ****

## **6****. Применение паттернов ****GoF**

В ходе детального проектирования были применены следующие паттерны проектирования для решения типовых архитектурных задач.

## **6****.1. Паттерн Strategy (Стратегия)**

### Задача

Реализация гибкой проверки совместимости лекарственных препаратов. Правила проверки могут меняться (разные справочники, разные алгоритмы для разных групп лекарств).

### Решение****

Выделен интерфейс InteractionStrategy с методом check(List<Medication> meds). Реализованы конкретные стратегии: StandardInteractionCheck (базовая проверка), StrictGeriatricCheck (усиленная проверка для пожилых), PediatricCheck (для детей).

### Обоснование****

Позволяет менять алгоритм проверки во время выполнения (в зависимости от возраста пациента) без изменения кода сервиса PrescriptionService. Соответствует принципу Open/Closed.

## **Пример**** ****кода****:**

public interface InteractionStrategy {    void checkCompatibility(List<Medication> medications) throws DrugInteractionException;}public class PrescriptionService {    private InteractionStrategy strategy;        public void setStrategy(InteractionStrategy strategy) {        this.strategy = strategy;    }    public Prescription create(PrescriptionDto dto) {        // ... создание объекта        strategy.checkCompatibility(dto.getMedications()); // Полиморфный вызов        // ... сохранение    }}

## **6****.2. Паттерн Observer (Наблюдатель)**

### Задача

Необходимость уведомления множества подписчиков (Врач, Пациент, Архив) о событии «Результат анализа готов» без жесткой связи между модулями.

### Решение

Класс LabResult (или сервис, управляющий им) выступает как Subject. Классы EmailNotifier, SmsNotifier, DoctorDashboardUpdater реализуют интерфейс Observer.

### Обоснование****

Устраняет прямую зависимость модуля лаборатории от модуля уведомлений. Легко добавить нового подписчика (например, чат-бот), не меняя код загрузки результатов.

## **Пример кода:**

public interface ResultObserver {    void onResultReady(LabResult result);}public class LabResultService {    private List<ResultObserver> observers = new ArrayList<>();    public void attach(ResultObserver o) { observers.add(o); }    public LabResult submit(Long requestId, Map<String, Object> data) {        LabResult result = repo.save(new LabResult(requestId, data));        notifyObservers(result);        return result;    }    private void notifyObservers(LabResult r) {        for (ResultObserver o : observers) {            o.onResultReady(r);        }    }}

### **6****.3. Паттерн Factory ****Method**** (Фабричный метод)**

### Задача

Создание объектов репозиториев в слое Foundation. В будущем может потребоваться замена реализации (например, с JPA на JDBC или Mock для тестов).

### Решение

Абстрактный класс RepositoryFactory с методом createPatientRepository(). Конкретные фабрики JpaRepositoryFactory и JdbcRepositoryFactory создают соответствующие реализации.

### Обоснование****

Инкапсулирует логику создания объектов. Позволяет конфигурировать слой персистентности через конфигурационный файл или свойства, не меняя бизнес-код.

## **Пример**** ****кода****:**

public abstract class RepositoryFactory {    public abstract PatientRepository createPatientRepository();    public abstract PrescriptionRepository createPrescriptionRepository();}public class JpaRepositoryFactory extends RepositoryFactory {    @Override    public PatientRepository createPatientRepository() {        return new PatientRepositoryJpa(entityManager);    }    // ...}

## ****

## **7****. Заключение**

В рамках выполнения данной лабораторной работы был успешно реализован критически важный этап детального проектирования поведения системы «Управление медицинскими назначениями», который служит связующим звеном между статической архитектурой и будущей программной реализацией. Основной результат работы заключается в трансформации абстрактных сценариев использования в четкие, пошаговые алгоритмы взаимодействия объектов, строго следующие принципам многослойной архитектуры PCMEF. Построение трех ключевых диаграмм последовательности позволило не только визуализировать потоки данных для наиболее сложных бизнес-процессов, таких как выписка рецепта с проверкой совместимости лекарств, регистрация лабораторных результатов и формирование сводной медицинской карты, но и выявить скрытые нюансы реализации, которые невозможно обнаружить на уровне статической модели классов.

В ходе детального анализа взаимодействий была проведена существенная доработка проектной модели классов. Выявленные в процессе моделирования недостающие методы, необходимые параметры и новые интерфейсы позволили уточнить контракты между слоями системы, сделав их более полными и готовыми к непосредственному кодированию. Особое внимание было уделено соблюдению дисциплины вызовов сверху вниз: от уровня представления через контроллеры и медиаторы к доменным сущностям и инфраструктуре, что гарантирует сохранение архитектурной чистоты и предотвращает возникновение недопустимых циклических зависимостей в будущем коде.

Значимым итогом работы стало обоснованное внедрение паттернов проектирования GoF, которые придали системе необходимую гибкость и расширяемость. Применение паттерна Strategy для вариативной проверки лекарственных взаимодействий позволило инкапсулировать сложные алгоритмы и сделать их легко заменяемыми без модификации основного кода сервиса. Использование паттерна Observer обеспечило слабую связанность модуля регистрации результатов с подсистемой уведомлений, открывая возможность простого добавления новых каналов оповещения. Внедрение паттерна Factory Method заложило фундамент для независимости бизнес-логики от конкретной технологии доступа к данным, что упростит тестирование и потенциальную миграцию слоев персистентности.

Подготовленная спецификация ключевых методов с подробным описанием сигнатур, параметров и исключений в стиле JavaDoc завершает этап проектирования, предоставляя разработчикам исчерпывающее руководство к действию. Созданный комплект документации минимизирует риски архитектурных ошибок на этапе реализации, сокращает время на принятие проектных решений программистами и обеспечивает единое понимание логики работы системы всеми участниками команды. Таким образом, выполненная работа полностью подготовила теоретический и проектный фундамент для перехода к этапу написания кода, настройки среды разработки и создания работающего прототипа системы в следующей лабораторной работе.** ******

## **8****. Список использованных источников**

Гамма Э., Хелм Р., Джонсон Р., Влиссидес Дж. Приемы объектно-ориентированного проектирования. Паттерны проектирования. — СПб.: Питер, 2020.
Фаулер М. UML. Основы. — М.: Вильямс, 2019.
Документация PlantUML [Электронный ресурс]. – URL: [https://plantuml.com/ru/sequence-diagram](https://plantuml.com/ru/sequence-diagram)
Материалы лекций курса «Проектирование информационных систем».
Отчеты по лабораторным работам №1-№4 (предыдущие этапы проекта).
## ****

## **9****. Приложения (Исходный код ****PlantUML****)**

### **Приложение А. Диаграмма последовательности: Создание назначения (UC-001)**

@startumltitle Диаграмма последовательности: Создание назначения (UC-001)actor "Врач" as Doctorboundary "PrescriptionUI" as UIcontrol "PrescriptionController" as Ctrlentity "PrescriptionService" as Serviceentity "DrugInteractionStrategy" as Strategyentity "Prescription" as PresEntdatabase "PrescriptionRepository" as Repodatabase "ExternalDrugDB" as ExtDBDoctor -> UI : Заполняет форму\n(препараты, диагноз)activate UIUI -> Ctrl : createPrescription(dto, doctorId)activate CtrlCtrl -> Service : createPrescription(dto, doctorId)activate ServiceService -> ExtDB : getMedicationDetails(ids)activate ExtDBExtDB --> Service : List<Medication>deactivate ExtDBService -> Strategy : checkCompatibility(meds)activate Strategyalt Препараты совместимы    Strategy --> Service : OK    deactivate Strategy        Service -> PresEnt : new Prescription(dto)    activate PresEnt    PresEnt --> Service : instance    deactivate PresEnt        Service -> Repo : save(prescription)    activate Repo    Repo --> Service : savedPrescription    deactivate Repo        Service --> Ctrl : prescriptionDto    deactivate Service    Ctrl --> UI : showSuccess(id)    deactivate Ctrl    UI --> Doctor : Показать номер рецепта    deactivate UIelse Обнаружена несовместимость    Strategy --> Service : throw DrugInteractionException    deactivate Strategy    Service --> Ctrl : exception    deactivate Service    Ctrl --> UI : showError("Конфликт лекарств")    deactivate Ctrl    UI --> Doctor : Отобразить предупреждение    deactivate UIend@enduml

### **Приложение Б. Диаграмма последовательности: Регистрация результатов (UC-002)**

@startumltitle Диаграмма последовательности: Регистрация результатов (UC-002)actor "Лаборант" as LabTechboundary "LabResultUI" as UIcontrol "LabResultController" as Ctrlentity "LabResultService" as Serviceentity "LabRequest" as RequestEntentity "LabResult" as ResultEntdatabase "LabRepository" as Repoboundary "NotificationService" as NotifyLabTech -> UI : Вводит данные анализаactivate UIUI -> Ctrl : submitResults(requestId, data)activate CtrlCtrl -> Service : submitResults(requestId, data, techId)activate ServiceService -> Repo : findRequestById(requestId)activate RepoRepo --> Service : requestdeactivate Repoalt Request is Active    Service -> RequestEnt : close()    activate RequestEnt    RequestEnt --> Service : status updated    deactivate RequestEnt    Service -> ResultEnt : new LabResult(data)    activate ResultEnt    ResultEnt --> Service : result    deactivate ResultEnt    Service -> Repo : save(result)    activate Repo    Repo --> Service : saved    deactivate Repo    par Уведомление подписчиков        Service -> Notify : onResultReady(result)        activate Notify        Notify --> Service : sent        deactivate Notify    end    Service --> Ctrl : resultDto    deactivate Service    Ctrl --> UI : showSuccess()    deactivate Ctrl    UI --> LabTech : Подтверждение    deactivate UIelse Request Closed    Service --> Ctrl : throw RequestClosedException    deactivate Service    Ctrl --> UI : showError()    deactivate Ctrl    UI --> LabTech : Ошибка    deactivate UIend@enduml

### **Приложение В. Диаграмма последовательности: Просмотр истории (UC-003)**

@startumltitle Диаграмма последовательности: Просмотр истории (UC-003)actor "Пациент" as Patientboundary "PatientAppUI" as UIcontrol "MedicalRecordController" as Ctrlentity "MedicalRecordFacade" as Facadedatabase "VisitRepository" as VisitRepodatabase "PrescriptionRepository" as PresRepodatabase "LabRepository" as LabRepoPatient -> UI : Нажимает "История болезни"activate UIUI -> Ctrl : getMedicalRecord(patientId, viewerId)activate CtrlCtrl -> Facade : getFullRecord(patientId, viewerId)activate FacadeFacade -> VisitRepo : findByPatientId(patientId)activate VisitRepoVisitRepo --> Facade : List<Visit>deactivate VisitRepoFacade -> PresRepo : findActiveByPatient(patientId)activate PresRepoPresRepo --> Facade : List<Prescription>deactivate PresRepoFacade -> LabRepo : findCompletedByPatient(patientId)activate LabRepoLabRepo --> Facade : List<LabResult>deactivate LabRepoloop Форматирование данных    Facade -> Facade : aggregateData(visits, presc, labs)endFacade --> Ctrl : MedicalRecordSummaryDtodeactivate FacadeCtrl --> UI : summaryDtodeactivate CtrlUI --> Patient : Отображение таймлайнаdeactivate UI@enduml

## **Приложение Г. Уточненная диаграмма классов (Фрагмент)**

@startumltitle Уточненная диаграмма классов (Design Class Diagram)package "Mediator Layer" {    interface IPrescriptionService {        + createPrescription(dto: PrescriptionDto, doctorId: Long): PrescriptionDto        + setStrategy(strategy: InteractionStrategy): void    }        class PrescriptionServiceImpl {        - strategy: InteractionStrategy        - repo: IPrescriptionRepository        + createPrescription(...): PrescriptionDto        + validate(...): void    }    interface InteractionStrategy {        + checkCompatibility(meds: List<Medication>): void    }        class StandardStrategy implements InteractionStrategy    class GeriatricStrategy implements InteractionStrategy    interface INotificationService {        + send(message: String): void    }        class LabResultService {        - observers: List<IResultObserver>        + attach(o: IResultObserver): void        + submitResults(...): LabResultDto    }}package "Entity Layer" {    class Prescription {        - items: List<PrescriptionItem>        + addItem(item: PrescriptionItem): void        + validate(): boolean    }        class LabResult {        + isReady(): boolean    }}PrescriptionServiceImpl ..> IPrescriptionRepositoryPrescriptionServiceImpl ..> InteractionStrategyPrescriptionServiceImpl ..> PrescriptionLabResultService ..> IResultObserver@enduml


