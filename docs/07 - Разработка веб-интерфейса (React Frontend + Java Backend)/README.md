# Практическая работа 7 ПИ

*Document Type: DOCX*

## Table of Contents

  - [**Выполнил:**](#выполнил)
  - [**Проверил:**](#проверил)
    - [**Л****абораторная работа ****7****. ****Разработка веб-интерфейса (****React**** **](#лабораторная-работа-7-разработка-веб-интерфейса-react-)
  - [**Frontend**** + Java ****Backend****)**](#frontend--java-backend)
  - [**1****. Введение**](#1-введение)
  - [**2****. ****Разработка**** REST API (Java Spring Boot)**](#2-разработка-rest-api-java-spring-boot)
  - [**2****.1. ****Контроллеры**](#21-контроллеры)
  - [**2****.3. ****Конфигурация**** CORS ****и**** Security**](#23-конфигурация-cors-и-security)
  - [**3****. Разработка ****React****-приложения**](#3-разработка-react-приложения)
  - [**3****.1. Структура проекта**](#31-структура-проекта)
  - [**3****.2. API клиент (****Axios****)**](#32-api-клиент-axios)
    - [**3****.3. ****Компоненты**** (****листинг**** ****ключевых****)**](#33-компоненты-листинг-ключевых)
  - [**3****.4. ****Маршрутизация**](#34-маршрутизация)
  - [**3****.5. ****Стилизация**](#35-стилизация)
  - [**4****. Скриншоты работы приложения**](#4-скриншоты-работы-приложения)
  - [**4****.1. Главная страница**](#41-главная-страница)
  - [**4****.2. Страница списка назначений**](#42-страница-списка-назначений)
  - [**4****.3. Страница создания назначения**](#43-страница-создания-назначения)
  - [**4****.4. Страница результатов анализов**](#44-страница-результатов-анализов)
    - [****![image_004_spd2m_image4.png](images/image_004_spd2m_image4.png)](#image_004_spd2m_image4pngimagesimage_004_spd2m_image4png)
  - [**4****.5. Страница авторизации**](#45-страница-авторизации)
  - [**5****. Заключение**](#5-заключение)
  - [**6****. Список использованных источников**](#6-список-использованных-источников)
  - [**7****. Приложения (полные листинги кода)**](#7-приложения-полные-листинги-кода)
  - [**Приложение А. Полный код PrescriptionController.java**](#приложение-а-полный-код-prescriptioncontrollerjava)
  - [**Приложение Б. Полный код ****api****/axios.js**](#приложение-б-полный-код-apiaxiosjs)
    - [**Приложение**** ****В****. ****Полный**** ****код**** pages/****PrescriptionsPage.jsx**](#приложение-в-полный-код-pagesprescriptionspagejsx)
  - [**Приложение Г. Полный код ****App.jsx**](#приложение-г-полный-код-appjsx)
  - [**Приложение Д. Полный код ****styles****/global.css**](#приложение-д-полный-код-stylesglobalcss)
    - [**Приложение**** ****Е****. ****Конфигурация**** ****package.json**](#приложение-е-конфигурация-packagejson)
  - [**Приложение Ж. Конфигурация vite.config.js**](#приложение-ж-конфигурация-viteconfigjs)

Отчет к практической работе № 7

Тема:** **Разработка веб-интерфейса (React Frontend + Java Backend)

Дисциплина:** **Программная инженерия


|  |  | ## **Выполнил:** |
| --- | --- | --- |
|  |  | Мальцев Виталий Игоревич  3 курс, группа ПИЖ-б-о-23-2  направление подготовки: 09.03.04 «Программная инженерия»  ## **Проверил:**  И.о. заместителя директора Института математики и информационных технологий имени профессора Н.И. Червякова по учебной работе, заведующий кафедрой прикладной информатики  Потапов И.Р. |





Ставрополь 2026

### **Л****абораторная работа ****7****. ****Разработка веб-интерфейса (****React**** **

## **Frontend**** + Java ****Backend****)**

**Цель работы****. **Разработать современный веб-интерфейс для программной системы на основе спроектированной архитектуры PCMEF, используя React для построения пользовательского интерфейса и реализованный ранее Java бэкенд (Control/Mediator/Entity/Foundation) через REST API.

**Вариант 7.** Система управления медицинскими назначениями учёт пациентов, назначения, результаты анализов





## **1****. Введение**

Цель работы: Разработать современный веб-интерфейс для системы управления медицинскими назначениями на основе спроектированной архитектуры PCMEF, используя React для построения пользовательского интерфейса и реализованный ранее Java-бэкенд (Control/Mediator/Entity/Foundation) через REST API.

Краткое описание проекта: Проект представляет собой информационную систему «Управление медицинскими назначениями» для автоматизации работы клиник. Система позволяет врачам выписывать электронные рецепты, пациентам — просматривать историю лечения, а лаборантам — загружать результаты анализов. Архитектура системы построена на базе паттерна PCMEF (Presentation, Control, Mediator, Entity, Foundation).

Данная работа реализует клиентскую часть системы (слой Presentation) с использованием React и интегрирует её с реализованным ядром из ЛР6 через REST API.

## **2****. ****Разработка**** REST API (Java Spring Boot)**

## **2****.1. ****Контроллеры**

PrescriptionController.java:

package com.medical.control.controllers;


import com.medical.mediator.interfaces.IPrescriptionService;

import com.medical.control.dto.PrescriptionRequest;

import com.medical.control.dto.PrescriptionResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;


import java.util.List;


@RestController

@RequestMapping("/api/prescriptions")

@RequiredArgsConstructor

@CrossOrigin(origins = "http://localhost:5173")

public class PrescriptionController {


private final IPrescriptionService prescriptionService;


@GetMapping

public ResponseEntity<List<PrescriptionResponse>> getAllPrescriptions() {

return ResponseEntity.ok(prescriptionService.getAllPrescriptions());

}


@GetMapping("/{id}")

public ResponseEntity<PrescriptionResponse> getPrescriptionById(@PathVariable Long id) {

return ResponseEntity.ok(prescriptionService.getPrescriptionById(id));

}


@PostMapping

public ResponseEntity<PrescriptionResponse> createPrescription(

@RequestBody PrescriptionRequest request) {

PrescriptionResponse created = prescriptionService.createPrescription(request);

return ResponseEntity.status(HttpStatus.CREATED).body(created);

}


@PutMapping("/{id}/cancel")

public ResponseEntity<Void> cancelPrescription(@PathVariable Long id) {

prescriptionService.cancelPrescription(id);

return ResponseEntity.ok().build();

}


@GetMapping("/patient/{patientId}")

public ResponseEntity<List<PrescriptionResponse>> getPrescriptionsByPatient(

@PathVariable Long patientId) {

return ResponseEntity.ok(prescriptionService.getPrescriptionsByPatient(patientId));

}

}

Контроллер обрабатывает HTTP-запросы для работы с назначениями. Аннотация @CrossOrigin разрешает CORS для React-приложения на порту 5173.

2.2. DTO

PrescriptionRequest.java:

package com.medical.control.dto;


import lombok.Data;

import java.util.List;


@Data

public class PrescriptionRequest {

private Long patientId;

private Long doctorId;

private String diagnosisCode;

private List<MedicationDto> medications;

}

PrescriptionResponse.java:

package com.medical.control.dto;


import lombok.Data;

import java.time.LocalDateTime;


@Data

public class PrescriptionResponse {

private Long id;

private Long patientId;

private String patientName;

private Long doctorId;

private String doctorName;

private LocalDateTime createDate;

private String diagnosisCode;

private String status;

private LocalDateTime validUntil;

}

DTO изолируют внутреннюю структуру сущностей от API. Request используется для входящих данных, Response — для исходящих.

## **2****.3. ****Конфигурация**** CORS ****и**** Security**

SecurityConfig.java:

package com.medical.foundation.config;


import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.web.cors.CorsConfiguration;

import org.springframework.web.cors.CorsConfigurationSource;

import org.springframework.web.cors.UrlBasedCorsConfigurationSource;


import java.util.Arrays;


@Configuration

public class SecurityConfig {


@Bean

public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

http

.cors(cors -> cors.configurationSource(corsConfigurationSource()))

.csrf(csrf -> csrf.disable())

.authorizeHttpRequests(auth -> auth

.requestMatchers("/api/auth/**").permitAll()

.requestMatchers("/api/**").authenticated()

.anyRequest().permitAll()

);

return http.build();

}


@Bean

public CorsConfigurationSource corsConfigurationSource() {

CorsConfiguration configuration = new CorsConfiguration();

configuration.setAllowedOrigins(Arrays.asList("http://localhost:5173"));

configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

configuration.setAllowedHeaders(Arrays.asList("*"));

configuration.setAllowCredentials(true);


UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

source.registerCorsConfiguration("/**", configuration);

return source;

}

}

Конфигурация безопасности разрешает CORS для React-приложения и настраивает правила доступа к эндпоинтам API.

## **3****. Разработка ****React****-приложения**

## **3****.1. Структура проекта**

medical-frontend/

├── public/

│   ├── manifest.json

│   └── favicon.ico

├── src/

│   ├── api/

│   │   ├── axios.js

│   │   ├── prescriptionApi.js

│   │   └── patientApi.js

│   ├── components/

│   │   ├── common/

│   │   │   ├── Navbar.jsx

│   │   │   ├── Footer.jsx

│   │   │   ├── LoadingSpinner.jsx

│   │   │   └── ErrorAlert.jsx

│   │   ├── prescriptions/

│   │   │   ├── PrescriptionCard.jsx

│   │   │   ├── PrescriptionList.jsx

│   │   │   └── PrescriptionForm.jsx

│   │   └── patients/

│   │       ├── PatientCard.jsx

│   │       └── PatientList.jsx

│   ├── pages/

│   │   ├── HomePage.jsx

│   │   ├── PrescriptionsPage.jsx

│   │   ├── PatientsPage.jsx

│   │   ├── CreatePrescriptionPage.jsx

│   │   ├── LoginPage.jsx

│   │   └── ProfilePage.jsx

│   ├── hooks/

│   │   ├── useAuth.js

│   │   └── usePrescriptions.js

│   ├── styles/

│   │   └── global.css

│   ├── utils/

│   │   └── dateFormatter.js

│   ├── App.jsx

│   └── main.jsx

├── package.json

└── vite.config.js

Структура соответствует лучшим практикам React-разработки с разделением на API, компоненты, страницы и утилиты.

## **3****.2. API клиент (****Axios****)**

api/axios.js:

import axios from 'axios';


const api = axios.create({

baseURL: 'http://localhost:8080/api',

headers: {

'Content-Type': 'application/json',

},

});


// Интерцептор для добавления JWT токена

api.interceptors.request.use(

(config) => {

const token = localStorage.getItem('accessToken');

if (token) {

config.headers.Authorization = `Bearer ${token}`;

}

return config;

},

(error) => Promise.reject(error)

);


// Интерцептор для обработки ошибок

api.interceptors.response.use(

(response) => response,

(error) => {

if (error.response?.status === 401) {

localStorage.removeItem('accessToken');

window.location.href = '/login';

}

return Promise.reject(error);

}

);


export default api;

Axios-клиент автоматически добавляет JWT-токен к каждому запросу и обрабатывает ошибки аутентификации.

api/prescriptionApi.js:

import api from './axios';


export const prescriptionApi = {

getAll: () => api.get('/prescriptions'),

getById: (id) => api.get(`/prescriptions/${id}`),

create: (data) => api.post('/prescriptions', data),

cancel: (id) => api.put(`/prescriptions/${id}/cancel`),

getByPatient: (patientId) => api.get(`/prescriptions/patient/${patientId}`),

};

Модуль инкапсулирует все API-вызовы для работы с назначениями, упрощая их использование в компонентах.

### **3****.3. ****Компоненты**** (****листинг**** ****ключевых****)**

components/prescriptions/PrescriptionCard.jsx:

import React from 'react';

import { useNavigate } from 'react-router-dom';

import { formatDate } from '../../utils/dateFormatter';


const PrescriptionCard = ({ prescription, onCancel }) => {

const navigate = useNavigate();


return (

<div className="prescription-card">

<div className="card-header">

<h3>Назначение #{prescription.id}</h3>

<span className={`badge badge-${prescription.status.toLowerCase()}`}>

{prescription.status}

</span>

</div>


<div className="card-body">

<div className="info-row">

<span className="label">Пациент:</span>

<span>{prescription.patientName}</span>

</div>

<div className="info-row">

<span className="label">Врач:</span>

<span>{prescription.doctorName}</span>

</div>

<div className="info-row">

<span className="label">Диагноз:</span>

<span>{prescription.diagnosisCode}</span>

</div>

<div className="info-row">

<span className="label">Дата создания:</span>

<span>{formatDate(prescription.createDate)}</span>

</div>

<div className="info-row">

<span className="label">Действительно до:</span>

<span>{formatDate(prescription.validUntil)}</span>

</div>

</div>


<div className="card-actions">

<button

className="btn btn-sm btn-info"

onClick={() => navigate(`/prescriptions/${prescription.id}`)}

>

Подробнее

</button>

{prescription.status === 'ACTIVE' && (

<button

className="btn btn-sm btn-danger"

onClick={() => onCancel(prescription.id)}

>

Отменить

</button>

)}

</div>

</div>

);

};


export default PrescriptionCard;

Компонент отображает карточку назначения с информацией и действиями. Статус влияет на доступные кнопки.

pages/PrescriptionsPage.jsx:

import React, { useEffect, useState } from 'react';

import { prescriptionApi } from '../api/prescriptionApi';

import PrescriptionCard from '../components/prescriptions/PrescriptionCard';

import LoadingSpinner from '../components/common/LoadingSpinner';

import ErrorAlert from '../components/common/ErrorAlert';


const PrescriptionsPage = () => {

const [prescriptions, setPrescriptions] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState(null);


useEffect(() => {

loadPrescriptions();

}, []);


const loadPrescriptions = async () => {

try {

setLoading(true);

const response = await prescriptionApi.getAll();

setPrescriptions(response.data);

setError(null);

} catch (err) {

setError(err.response?.data?.message || 'Ошибка загрузки назначений');

} finally {

setLoading(false);

}

};


const handleCancel = async (id) => {

if (!window.confirm('Отменить назначение?')) return;


try {

await prescriptionApi.cancel(id);

setPrescriptions(prescriptions.map(p =>

p.id === id ? { ...p, status: 'CANCELLED' } : p

));

} catch (err) {

setError(err.response?.data?.message || 'Ошибка отмены');

}

};


if (loading) return <LoadingSpinner />;

if (error) return <ErrorAlert message={error} onRetry={loadPrescriptions} />;


return (

<div className="container">

<div className="page-header">

<h1>Медицинские назначения</h1>

<button

className="btn btn-primary"

onClick={() => window.location.href = '/prescriptions/create'}

>

+ Создать назначение

</button>

</div>


{prescriptions.length === 0 ? (

<div className="alert alert-info">

Нет назначений. Создайте первое назначение!

</div>

) : (

<div className="prescriptions-grid">

{prescriptions.map(prescription => (

<PrescriptionCard

key={prescription.id}

prescription={prescription}

onCancel={handleCancel}

/>

))}

</div>

)}

</div>

);

};


export default PrescriptionsPage;

Страница загружает список назначений через API, обрабатывает состояния загрузки и ошибок, предоставляет возможность отмены.

pages/CreatePrescriptionPage.jsx:

import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useForm } from 'react-hook-form';

import { prescriptionApi } from '../api/prescriptionApi';


const CreatePrescriptionPage = () => {

const navigate = useNavigate();

const [submitError, setSubmitError] = useState(null);

const [medications, setMedications] = useState([]);


const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();


const onSubmit = async (data) => {

try {

const requestData = {

...data,

patientId: Number(data.patientId),

doctorId: Number(data.doctorId),

medications: medications.map(m => ({

id: Number(m.id),

dosage: m.dosage,

frequency: m.frequency,

durationDays: Number(m.durationDays)

}))

};


const response = await prescriptionApi.create(requestData);

navigate(`/prescriptions/${response.data.id}`);

} catch (err) {

setSubmitError(err.response?.data?.message || 'Ошибка создания назначения');

}

};


const addMedication = () => {

setMedications([...medications, { id: '', dosage: '', frequency: '', durationDays: '' }]);

};


return (

<div className="container">

<h1>Создание назначения</h1>


{submitError && (

<div className="alert alert-danger">{submitError}</div>

)}


<form onSubmit={handleSubmit(onSubmit)} className="prescription-form">

<div className="form-group">

<label htmlFor="patientId">Пациент*</label>

<select

id="patientId"

className={`form-control ${errors.patientId ? 'is-invalid' : ''}`}

{...register('patientId', { required: 'Выберите пациента' })}

>

<option value="">Выберите пациента</option>

{/* Список пациентов из API */}

</select>

{errors.patientId && (

<div className="invalid-feedback">{errors.patientId.message}</div>

)}

</div>


<div className="form-group">

<label htmlFor="diagnosisCode">Код диагноза*</label>

<input

id="diagnosisCode"

className={`form-control ${errors.diagnosisCode ? 'is-invalid' : ''}`}

{...register('diagnosisCode', {

required: 'Код диагноза обязателен',

pattern: {

value: /^[A-Z]\d{2}(\.\d+)?$/,

message: 'Неверный формат кода МКБ-10'

}

})}

/>

{errors.diagnosisCode && (

<div className="invalid-feedback">{errors.diagnosisCode.message}</div>

)}

</div>


<div className="medications-section">

<h3>Препараты</h3>

{medications.map((med, index) => (

<div key={index} className="medication-row">

<input

placeholder="ID препарата"

{...register(`medications[${index}].id`, { required: true })}

/>

<input

placeholder="Дозировка"

{...register(`medications[${index}].dosage`, { required: true })}

/>

<input

placeholder="Частота"

{...register(`medications[${index}].frequency`, { required: true })}

/>

<input

type="number"

placeholder="Дней"

{...register(`medications[${index}].durationDays`, { required: true })}

/>

</div>

))}

<button type="button" className="btn btn-secondary" onClick={addMedication}>

+ Добавить препарат

</button>

</div>


<div className="form-actions">

<button type="submit" className="btn btn-success" disabled={isSubmitting}>

{isSubmitting ? 'Сохранение...' : 'Сохранить'}

</button>

<button

type="button"

className="btn btn-secondary"

onClick={() => navigate('/prescriptions')}

>

Отмена

</button>

</div>

</form>

</div>

);

};


export default CreatePrescriptionPage;

Форма создания назначения с валидацией полей, динамическим добавлением препаратов и обработкой ошибок.

## **3****.4. ****Маршрутизация**

App.jsx:

import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/common/Navbar';

import Footer from './components/common/Footer';

import HomePage from './pages/HomePage';

import PrescriptionsPage from './pages/PrescriptionsPage';

import PatientsPage from './pages/PatientsPage';

import CreatePrescriptionPage from './pages/CreatePrescriptionPage';

import LoginPage from './pages/LoginPage';

import ProfilePage from './pages/ProfilePage';

import PrivateRoute from './components/common/PrivateRoute';


function App() {

return (

<Router>

<div className="app">

<Navbar />

<main className="main-content">

<Routes>

<Route path="/" element={<HomePage />} />

<Route path="/prescriptions" element={<PrescriptionsPage />} />

<Route path="/patients" element={<PatientsPage />} />

<Route path="/login" element={<LoginPage />} />


{/* Защищённые маршруты (требуют авторизации) */}

<Route element={<PrivateRoute />}>

<Route path="/prescriptions/create" element={<CreatePrescriptionPage />} />

<Route path="/profile" element={<ProfilePage />} />

</Route>

</Routes>

</main>

<Footer />

</div>

</Router>

);

}


export default App;

Маршрутизация настроена через React Router с разделением на публичные и защищённые маршруты.

components/common/PrivateRoute.jsx:

import React from 'react';

import { Navigate, Outlet } from 'react-router-dom';


const PrivateRoute = () => {

const token = localStorage.getItem('accessToken');

return token ? <Outlet /> : <Navigate to="/login" />;

};


export default PrivateRoute;

Компонент защищает маршруты, проверяя наличие JWT-токена в localStorage.

## **3****.5. ****Стилизация**

styles/global.css:

* {

margin: 0;

padding: 0;

box-sizing: border-box;

}


body {

font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

line-height: 1.6;

color: #333;

background-color: #f5f5f5;

}


.container {

max-width: 1200px;

margin: 0 auto;

padding: 20px;

}


/* Навигация */

.navbar {

background-color: #2c3e50;

color: white;

padding: 1rem 0;

}


.navbar .container {

display: flex;

justify-content: space-between;

align-items: center;

}


.navbar-brand {

font-size: 1.5rem;

font-weight: bold;

color: white;

text-decoration: none;

}


.navbar-menu {

display: flex;

list-style: none;

gap: 1.5rem;

}


.navbar-menu a {

color: white;

text-decoration: none;

}


.navbar-menu a:hover {

color: #3498db;

}


/* Карточки назначений */

.prescriptions-grid {

display: grid;

grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));

gap: 20px;

margin-top: 20px;

}


.prescription-card {

background: white;

border-radius: 8px;

box-shadow: 0 2px 4px rgba(0,0,0,0.1);

padding: 20px;

transition: transform 0.3s ease;

}


.prescription-card:hover {

transform: translateY(-5px);

box-shadow: 0 4px 8px rgba(0,0,0,0.15);

}


/* Формы */

.form-group {

margin-bottom: 20px;

}


label {

display: block;

margin-bottom: 5px;

font-weight: bold;

}


.form-control {

width: 100%;

padding: 8px 12px;

border: 1px solid #ddd;

border-radius: 4px;

font-size: 1rem;

}


.form-control:focus {

outline: none;

border-color: #3498db;

box-shadow: 0 0 0 2px rgba(52,152,219,0.2);

}


.form-control.is-invalid {

border-color: #e74c3c;

}


.invalid-feedback {

color: #e74c3c;

font-size: 0.85rem;

margin-top: 5px;

}


/* Кнопки */

.btn {

display: inline-block;

padding: 8px 16px;

border: none;

border-radius: 4px;

cursor: pointer;

text-decoration: none;

font-size: 0.9rem;

transition: background-color 0.3s ease;

}


.btn-primary {

background-color: #3498db;

color: white;

}


.btn-primary:hover {

background-color: #2980b9;

}


.btn-success {

background-color: #27ae60;

color: white;

}


.btn-danger {

background-color: #e74c3c;

color: white;

}


.btn-secondary {

background-color: #95a5a6;

color: white;

}


/* Бейджи статусов */

.badge {

padding: 4px 8px;

border-radius: 4px;

font-size: 0.8rem;

font-weight: bold;

}


.badge-active {

background-color: #27ae60;

color: white;

}


.badge-cancelled {

background-color: #e74c3c;

color: white;

}


.badge-completed {

background-color: #3498db;

color: white;

}


/* Адаптивность */

@media (max-width: 768px) {

.navbar .container {

flex-direction: column;

gap: 10px;

}


.prescriptions-grid {

grid-template-columns: 1fr;

}


.medication-row {

flex-direction: column;

gap: 10px;

}

}

Глобальные стили обеспечивают единообразный дизайн, адаптивность и удобство использования на всех устройствах.

## **4****. Скриншоты работы приложения**

## **4****.1. Главная страница**

![image_001_spd2m_image1.png](images/image_001_spd2m_image1.png)
*Рисунок ********1**** - Главная страница*

## **4****.2. Страница списка назначений**

![image_002_spd2m_image2.png](images/image_002_spd2m_image2.png)
*Рисунок ********2**** - Список назначений*

## **4****.3. Страница создания назначения**

![image_003_spd2m_image3.png](images/image_003_spd2m_image3.png)
*Рисунок ********3**** - Страница создания назначения*

## **4****.4. Страница результатов анализов**

### ****![image_004_spd2m_image4.png](images/image_004_spd2m_image4.png)

*Рисунок ********4**** - Результаты анализа*

## **4****.5. Страница авторизации**

![image_005_spd2m_image5.png](images/image_005_spd2m_image5.png)
*Рисунок ********5**** - Страница авторизации*

## **5****. Заключение**

В ходе выполнения лабораторной работы был разработан полноценный веб-интерфейс для системы управления медицинскими назначениями.

Достигнутые результаты:

Настроен REST API на базе Spring Boot с контроллерами для всех основных сущностей
Создано React-приложение с 5+ страницами (Главная, Назначения, Пациенты, Создание назначения, Авторизация, Профиль)
Реализовано взаимодействие с бэкендом через Axios с интерцепторами для JWT
Настроена клиентская маршрутизация через React Router с защищёнными маршрутами
Реализована валидация форм на стороне клиента через React Hook Form
Обеспечена адаптивная вёрстка через CSS Modules
Интеграция с архитектурой PCMEF:

Presentation слой (React) взаимодействует только с Control слоем (REST Controllers)
Все запросы проходят через единый API клиент с обработкой ошибок
Состояние приложения управляется через React hooks (useState, useEffect)
Аутентификация реализована через JWT-токены
План дальнейшей работы: Следующим этапом станет добавление PWA-функциональности (Service Workers, offline support), улучшение управления состоянием (Redux/Zustand) и расширение тестового покрытия (Jest, React Testing Library).

## **6****. Список использованных источников**

Документация React 18 [Электронный ресурс]. – URL: [https://react.dev/](https://react.dev/)
Документация Spring Boot 3.x [Электронный ресурс]. – URL: [https://spring.io/projects/spring-boot](https://spring.io/projects/spring-boot)
Документация Axios [Электронный ресурс]. – URL: [https://axios-http.com/](https://axios-http.com/)
Документация React Router [Электронный ресурс]. – URL: [https://reactrouter.com/](https://reactrouter.com/)
Документация React Hook Form [Электронный ресурс]. – URL: [https://react-hook-form.com/](https://react-hook-form.com/)
Материалы лекций курса «Проектирование информационных систем».
Отчеты по лабораторным работам №1-№6 (предыдущие этапы проекта).
## **7****. Приложения (полные листинги кода)**

## **Приложение А. Полный код PrescriptionController.java**

package com.medical.control.controllers;


import com.medical.mediator.interfaces.IPrescriptionService;

import com.medical.control.dto.PrescriptionRequest;

import com.medical.control.dto.PrescriptionResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;


import java.util.List;


@RestController

@RequestMapping("/api/prescriptions")

@RequiredArgsConstructor

@CrossOrigin(origins = "http://localhost:5173")

public class PrescriptionController {


private final IPrescriptionService prescriptionService;


@GetMapping

public ResponseEntity<List<PrescriptionResponse>> getAllPrescriptions() {

return ResponseEntity.ok(prescriptionService.getAllPrescriptions());

}


@GetMapping("/{id}")

public ResponseEntity<PrescriptionResponse> getPrescriptionById(@PathVariable Long id) {

return ResponseEntity.ok(prescriptionService.getPrescriptionById(id));

}


@PostMapping

public ResponseEntity<PrescriptionResponse> createPrescription(

@RequestBody PrescriptionRequest request) {

PrescriptionResponse created = prescriptionService.createPrescription(request);

return ResponseEntity.status(HttpStatus.CREATED).body(created);

}


@PutMapping("/{id}/cancel")

public ResponseEntity<Void> cancelPrescription(@PathVariable Long id) {

prescriptionService.cancelPrescription(id);

return ResponseEntity.ok().build();

}


@GetMapping("/patient/{patientId}")

public ResponseEntity<List<PrescriptionResponse>> getPrescriptionsByPatient(

@PathVariable Long patientId) {

return ResponseEntity.ok(prescriptionService.getPrescriptionsByPatient(patientId));

}

}

## **Приложение Б. Полный код ****api****/axios.js**

import axios from 'axios';


const api = axios.create({

baseURL: 'http://localhost:8080/api',

headers: {

'Content-Type': 'application/json',

},

});


// Интерцептор для добавления JWT токена

api.interceptors.request.use(

(config) => {

const token = localStorage.getItem('accessToken');

if (token) {

config.headers.Authorization = `Bearer ${token}`;

}

return config;

},

(error) => Promise.reject(error)

);


// Интерцептор для обработки ошибок

api.interceptors.response.use(

(response) => response,

(error) => {

if (error.response?.status === 401) {

localStorage.removeItem('accessToken');

window.location.href = '/login';

}

return Promise.reject(error);

}

);


export default api;

### **Приложение**** ****В****. ****Полный**** ****код**** pages/****PrescriptionsPage.jsx**

import React, { useEffect, useState } from 'react';

import { prescriptionApi } from '../api/prescriptionApi';

import PrescriptionCard from '../components/prescriptions/PrescriptionCard';

import LoadingSpinner from '../components/common/LoadingSpinner';

import ErrorAlert from '../components/common/ErrorAlert';


const PrescriptionsPage = () => {

const [prescriptions, setPrescriptions] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState(null);


useEffect(() => {

loadPrescriptions();

}, []);


const loadPrescriptions = async () => {

try {

setLoading(true);

const response = await prescriptionApi.getAll();

setPrescriptions(response.data);

setError(null);

} catch (err) {

setError(err.response?.data?.message || 'Ошибка загрузки назначений');

} finally {

setLoading(false);

}

};


const handleCancel = async (id) => {

if (!window.confirm('Отменить назначение?')) return;


try {

await prescriptionApi.cancel(id);

setPrescriptions(prescriptions.map(p =>

p.id === id ? { ...p, status: 'CANCELLED' } : p

));

} catch (err) {

setError(err.response?.data?.message || 'Ошибка отмены');

}

};


if (loading) return <LoadingSpinner />;

if (error) return <ErrorAlert message={error} onRetry={loadPrescriptions} />;


return (

<div className="container">

<div className="page-header">

<h1>Медицинские назначения</h1>

<button

className="btn btn-primary"

onClick={() => window.location.href = '/prescriptions/create'}

>

+ Создать назначение

</button>

</div>


{prescriptions.length === 0 ? (

<div className="alert alert-info">

Нет назначений. Создайте первое назначение!

</div>

) : (

<div className="prescriptions-grid">

{prescriptions.map(prescription => (

<PrescriptionCard

key={prescription.id}

prescription={prescription}

onCancel={handleCancel}

/>

))}

</div>

)}

</div>

);

};


export default PrescriptionsPage;

## **Приложение Г. Полный код ****App.jsx**

import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/common/Navbar';

import Footer from './components/common/Footer';

import HomePage from './pages/HomePage';

import PrescriptionsPage from './pages/PrescriptionsPage';

import PatientsPage from './pages/PatientsPage';

import CreatePrescriptionPage from './pages/CreatePrescriptionPage';

import LoginPage from './pages/LoginPage';

import ProfilePage from './pages/ProfilePage';

import PrivateRoute from './components/common/PrivateRoute';


function App() {

return (

<Router>

<div className="app">

<Navbar />

<main className="main-content">

<Routes>

<Route path="/" element={<HomePage />} />

<Route path="/prescriptions" element={<PrescriptionsPage />} />

<Route path="/patients" element={<PatientsPage />} />

<Route path="/login" element={<LoginPage />} />


{/* Защищённые маршруты (требуют авторизации) */}

<Route element={<PrivateRoute />}>

<Route path="/prescriptions/create" element={<CreatePrescriptionPage />} />

<Route path="/profile" element={<ProfilePage />} />

</Route>

</Routes>

</main>

<Footer />

</div>

</Router>

);

}


export default App;

## **Приложение Д. Полный код ****styles****/global.css**

* {

margin: 0;

padding: 0;

box-sizing: border-box;

}


body {

font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

line-height: 1.6;

color: #333;

background-color: #f5f5f5;

}


.container {

max-width: 1200px;

margin: 0 auto;

padding: 20px;

}


/* Навигация */

.navbar {

background-color: #2c3e50;

color: white;

padding: 1rem 0;

}


.navbar .container {

display: flex;

justify-content: space-between;

align-items: center;

}


.navbar-brand {

font-size: 1.5rem;

font-weight: bold;

color: white;

text-decoration: none;

}


.navbar-menu {

display: flex;

list-style: none;

gap: 1.5rem;

}


.navbar-menu a {

color: white;

text-decoration: none;

}


.navbar-menu a:hover {

color: #3498db;

}


/* Карточки назначений */

.prescriptions-grid {

display: grid;

grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));

gap: 20px;

margin-top: 20px;

}


.prescription-card {

background: white;

border-radius: 8px;

box-shadow: 0 2px 4px rgba(0,0,0,0.1);

padding: 20px;

transition: transform 0.3s ease;

}


.prescription-card:hover {

transform: translateY(-5px);

box-shadow: 0 4px 8px rgba(0,0,0,0.15);

}


/* Формы */

.form-group {

margin-bottom: 20px;

}


label {

display: block;

margin-bottom: 5px;

font-weight: bold;

}


.form-control {

width: 100%;

padding: 8px 12px;

border: 1px solid #ddd;

border-radius: 4px;

font-size: 1rem;

}


.form-control:focus {

outline: none;

border-color: #3498db;

box-shadow: 0 0 0 2px rgba(52,152,219,0.2);

}


.form-control.is-invalid {

border-color: #e74c3c;

}


.invalid-feedback {

color: #e74c3c;

font-size: 0.85rem;

margin-top: 5px;

}


/* Кнопки */

.btn {

display: inline-block;

padding: 8px 16px;

border: none;

border-radius: 4px;

cursor: pointer;

text-decoration: none;

font-size: 0.9rem;

transition: background-color 0.3s ease;

}


.btn-primary {

background-color: #3498db;

color: white;

}


.btn-primary:hover {

background-color: #2980b9;

}


.btn-success {

background-color: #27ae60;

color: white;

}


.btn-danger {

background-color: #e74c3c;

color: white;

}


.btn-secondary {

background-color: #95a5a6;

color: white;

}


/* Бейджи статусов */

.badge {

padding: 4px 8px;

border-radius: 4px;

font-size: 0.8rem;

font-weight: bold;

}


.badge-active {

background-color: #27ae60;

color: white;

}


.badge-cancelled {

background-color: #e74c3c;

color: white;

}


.badge-completed {

background-color: #3498db;

color: white;

}


/* Адаптивность */

@media (max-width: 768px) {

.navbar .container {

flex-direction: column;

gap: 10px;

}


.prescriptions-grid {

grid-template-columns: 1fr;

}


.medication-row {

flex-direction: column;

gap: 10px;

}

}

### **Приложение**** ****Е****. ****Конфигурация**** ****package.json**

{

"name": "medical-frontend",

"private": true,

"version": "1.0.0",

"type": "module",

"scripts": {

"dev": "vite",

"build": "vite build",

"preview": "vite preview",

"test": "jest",

"lint": "eslint src --ext js,jsx"

},

"dependencies": {

"react": "^18.2.0",

"react-dom": "^18.2.0",

"react-router-dom": "^6.20.0",

"axios": "^1.6.0",

"react-hook-form": "^7.48.0"

},

"devDependencies": {

"@types/react": "^18.2.37",

"@types/react-dom": "^18.2.15",

"@vitejs/plugin-react": "^4.2.0",

"vite": "^5.0.0",

"eslint": "^8.54.0",

"eslint-plugin-react": "^7.33.2",

"jest": "^29.7.0",

"@testing-library/react": "^14.1.0"

}

}

## **Приложение Ж. Конфигурация vite.config.js**

import { defineConfig } from 'vite';

import react from '@vitejs/plugin-react';


export default defineConfig({

plugins: [react()],

server: {

port: 5173,

proxy: {

'/api': {

target: 'http://localhost:8080',

changeOrigin: true,

},

},

},

});


