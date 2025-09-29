

# 🐾 Administrador de Pacientes de Veterinaria

Aplicación **Fullstack MERN** para la gestión de pacientes de una clínica veterinaria.  
Permite registrar usuarios (veterinarios), iniciar sesión, confirmar cuenta vía email y administrar la información de sus pacientes.  

🔗 **Demo en línea:** [Ver aplicación en vivo](https://stunning-daifuku-239d48.netlify.app/)

El proyecto está dividido en dos repositorios:  
- 📂 **Backend (Node.js, Express, MongoDB, JWT, Nodemailer)**  
- 📂 **Frontend (React, Vite, Tailwind CSS)**  

---

## 🚀 Funcionalidades

### 🔑 Autenticación y seguridad
- Registro de usuario con confirmación de cuenta vía email (token con **JWT**).  
- Inicio de sesión con email y contraseña.  
- Recuperación de contraseña mediante enlace enviado por correo (**Nodemailer + Mailtrap**).  
- Actualización de contraseña desde el perfil.  
- Middleware de protección de rutas con **JWT**.  

### 👤 Gestión de perfil
- Editar nombre y email (obligatorios).  
- Agregar página web y teléfono (opcionales).  
- Actualizar contraseña desde el perfil.  

### 🐈 Administración de pacientes
- Formulario para registrar pacientes con:
  - Nombre
  - Propietario
  - Email
  - Fecha de alta
  - Síntomas
- Listado dinámico con opciones para **editar** o **eliminar** pacientes.  

### 🌐 Navegación
- **Pacientes**: vista principal con formulario y listado.  
- **Perfil**: edición de datos y actualización de contraseña.  
- **Cerrar sesión**.  

---

## 🛠️ Tecnologías utilizadas

### Frontend
- ⚛️ **React + Vite**  
- 🎨 **Tailwind CSS**  
- React Router DOM  
- Context API para manejo de autenticación y estado global  

### Backend
- 🌐 **Node.js + Express**  
- 🗄️ **MongoDB Atlas + Mongoose**  
- 🔑 **JWT** para autenticación  
- 📧 **Nodemailer + Mailtrap** para emails  
- 🛠️ **Postman** para pruebas de API  

---

## 🌐 Deploy
- **Frontend:** Netlify  
- **Backend:** Render  
- **Base de datos:** MongoDB Atlas

---

Este proyecto fue creado como parte del curso de Udemy: [JavaScript Moderno: Guía Definitiva Construye +10 Proyectos](https://www.udemy.com/course/javascript-moderno-guia-definitiva-construye-10-proyectos)

