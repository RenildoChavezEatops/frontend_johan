WhatsApp Bridge App – Fullstack (React + Django + Node.js)
-

Este proyecto es una aplicación fullstack que permite:

Conectar WhatsApp Web a un servidor Node.js usando whatsapp-web.js

Interactuar con WhatsApp desde un frontend hecho en React (Next.js)

Guardar mensajes, contactos y sesiones usando un backend en Django REST Framework

Enviar mensajes desde React → Node → WhatsApp

Cargar contactos y chats

Manejar la autenticación mediante JWT

Actualmente es un proyecto funcional, pero algunas características están incompletas (detalladas más abajo).

Arquitectura General
-
React (Next.js)
│
▼   (WebSocket)
Node.js (whatsapp-web.js)
│
▼ 
React (Next.js)
│
▼
Django REST Framework
│
▼
PostgreSQL

Flujo principal
-

1. React se conecta al servidor Node por WebSocket.

2. Node genera el QR → React lo muestra.

3. Usuario escanea el QR → se inicia la sesión.

4. React solicita contactos → Node los obtiene de WhatsApp.

5. Usuario envía mensajes desde React → Node los reenvía al número en WhatsApp.

6. Django almacena usuarios, mensajes, sesiones y lógica del sistema.

Tecnologías utilizadas
-

React 19.2.0 + Next.js 16.0.3

WebSockets

TailwindCSS

QRCodeSVG

Funcionalidades actuales
-
🔹 React (Next.js)

Conexión automática al WebSocket de Node.

Render del QR mientras WhatsApp no está autenticado.

Render del chat completo cuando WhatsApp está listo.

Listado de contactos con sus nombres, números e imágenes de perfil.

Envío de mensajes al contacto seleccionado.

Render de la conversación del chat seleccionado.

🔹 Nodo (WhatsApp Web JS)

Generación de QR en tiempo real.

Detección de eventos:

qr

ready

message

Envío de mensajes.

Obtención de contactos filtrados.

WebSocket server para comunicar React ↔ Node.

Docker — Multi-Stage Build
-

Este proyecto utiliza un Dockerfile de múltiples etapas para optimizar el tamaño de la imagen y acelerar el despliegue.

🔹 1. Etapa builder

En esta etapa se prepara y compila la aplicación:

Se instalan todas las dependencias, incluyendo las de desarrollo.

Se copia el código completo.

Se ejecuta npm run build, generando la carpeta .next/.

Esta etapa nunca se ejecuta en producción; solo prepara los artefactos necesarios.

🔹 2. Etapa runner

En la etapa final se construye la imagen optimizada:

Solo se copian los archivos requeridos para producción.

Se configuran las variables de entorno.

Se expone el puerto 3000.

Se inicia la aplicación con npm start.

Al excluir dependencias de desarrollo y archivos innecesarios, la imagen final es más ligera, segura y rápida.

🚀 Ejecutar el proyecto con Docker Compose

Para construir y levantar el entorno:

docker-compose up --build


Este comando:

Construirá la imagen usando el Dockerfile multi-stage

Levantará el contenedor del frontend

Hará disponible la app en http://localhost:3000

Funcionalidades PENDIENTES
-

Estas son partes faltantes o incompletas que deben implementarse:

❌ Diseño final del interface (UI/UX aún básico).

❌ Refresh automático del JWT cuando expira (actualmente solo login).

❌ Página de registro de usuarios.

❌ Escuchar mensajes entrantes desde Node.js por WebSocket y mostrarlos en tiempo real.

❌ Sincronizar chats entre Django y Node para mantener consistencia.

❌ Interceptor para el refresh del token

❌ Documentación

❌ Configuración del middleware