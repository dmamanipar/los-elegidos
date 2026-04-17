# ✦ Los Elegidos - Curso Bíblico Interactivo

Juego bíblico interactivo basado en el curso "Los Elegidos" de la UPeU (Universidad Peruana Unión) - Revival Week 2026.

## 🎯 Características

- 🔐 **Sistema de autenticación con PIN** — DNI como usuario + PIN personal de 4 dígitos
- 📧 **Recuperación de PIN por correo** — Si olvidas tu PIN, se envía uno nuevo a tu email
- ✅ **8 Lecciones** con 4 preguntas cada una (32 preguntas en total)
- ⭐ **Sistema de estrellas animadas** — Una estrella por cada respuesta correcta
- 🔒 **Flujo secuencial** — Cada lección desbloquea la siguiente
- 🏆 **Ranking global en tiempo real** con JSONBin.io
- 🛡️ **PIN hasheado con SHA-256** — Nunca se guarda en texto plano
- 🚫 **Bloqueo por intentos** — 5 intentos fallidos y se bloquea temporalmente
- 🔑 **Cambio de PIN** desde el menú de lecciones
- 📱 **Diseño responsive** — funciona en móvil, tablet y desktop

## 📋 Requisitos

- Cuenta gratuita en **JSONBin.io** (para la base de datos)
- Cuenta gratuita en **EmailJS.com** (para enviar correos)
- Cuenta gratuita en **GitHub** (para el hosting)

---

# 🚀 Despliegue paso a paso

## PASO 1: Base de datos en JSONBin.io (5 minutos)

### 1.1 — Crear cuenta y obtener API Key

1. Ve a **https://jsonbin.io/** → clic en **"Sign Up"**
2. Regístrate con **Google** o email
3. Menú lateral → **"API KEYS"**
4. En **"Master Key"** clic en el ojo 👁️ para revelarla
5. **Copia la clave completa** (empieza con `$2a$10$...`)

### 1.2 — Crear el "Bin"

1. Menú lateral → **"BINS"** → botón **"CREATE A BIN"**
2. BORRA el contenido por defecto y pega:
   ```json
   { "participants": [] }
   ```
3. Pon un **Bin Name**: `los-elegidos` (opcional)
4. Clic en el botón verde **"CREATE"**
5. **Copia el BIN ID** (arriba de la página, algo como `6762a1b2e41b4d34e4f8c3a1`)

### 1.3 — Pegar en el archivo

Edita `jsonbin-config.js`:
```javascript
const JSONBIN_CONFIG = {
  API_KEY: "$2a$10$TuApiKeyAqui...",
  BIN_ID: "6762a1b2e41b4d34e4f8c3a1"
};
```

---

## PASO 2: Envío de correos con EmailJS (10 minutos)

### 2.1 — Crear cuenta

1. Ve a **https://www.emailjs.com/** → clic en **"Sign Up"**
2. Regístrate con **Google** o email (plan gratuito: **200 emails/mes**)

### 2.2 — Conectar Gmail

1. Menú lateral → **"Email Services"** → **"Add New Service"**
2. Elige **"Gmail"** (o el proveedor que uses: Outlook, Yahoo, etc.)
3. Clic en **"Connect Account"** → autoriza con tu cuenta Google
4. Pon un Service Name: `Los Elegidos` (cualquier nombre)
5. Clic **"Create Service"**
6. **COPIA el SERVICE ID** (ej: `service_abc1234`)

### 2.3 — Crear la plantilla del correo

1. Menú lateral → **"Email Templates"** → **"Create New Template"**
2. En el editor configura así:

   **Subject (Asunto):**
   ```
   Tu nuevo PIN · Los Elegidos UPeU
   ```

   **Content (Contenido del email):**
   ```
   Hola {{to_name}},

   Hemos recibido una solicitud de recuperación de PIN para tu
   cuenta en Los Elegidos (Revival Week UPeU).

   Tu nuevo PIN temporal es: {{new_pin}}

   Usa este PIN junto con tu DNI para volver a ingresar al juego.

   Si no solicitaste este cambio, ignora este correo y considera
   cambiar tu PIN por seguridad.

   Con bendiciones,
   Pr. Tavito Cevallos
   Revival Week 2026 · UPeU
   ```

3. En el panel **"Settings"** del template:
   - **To Email:** `{{to_email}}`
   - **From Name:** `Los Elegidos UPeU`
   - **From Email:** deja el que sugiere (tu gmail)
   - **Reply To:** tu correo

4. Clic en **"Save"**
5. **COPIA el TEMPLATE ID** (ej: `template_xyz5678`)

### 2.4 — Obtener Public Key

1. Menú lateral → **"Account"** → **"General"**
2. En la sección **"API Keys"**
3. **COPIA la Public Key** (ej: `aBcDeFgHiJkLmNoP`)

### 2.5 — Pegar en el archivo

Edita `emailjs-config.js`:
```javascript
const EMAILJS_CONFIG = {
  PUBLIC_KEY: "aBcDeFgHiJkLmNoP",
  SERVICE_ID: "service_abc1234",
  TEMPLATE_ID: "template_xyz5678"
};
```

### 2.6 — Probar el envío (IMPORTANTE)

1. En EmailJS, ve a **"Email Templates"** → abre tu template
2. Clic en **"Test It"** arriba a la derecha
3. Llena los campos de prueba:
   - `to_email`: tu correo
   - `to_name`: Prueba
   - `new_pin`: 1234
4. Clic **"Send Test"**
5. Revisa tu bandeja (y spam) — debe llegar el correo
6. Si llega, ¡listo!

---

## PASO 3: Subir a GitHub (3 minutos)

### Opción A — Web de GitHub

1. Ve a **https://github.com** → **"+"** → **"New repository"**
2. Name: `los-elegidos`, marca **Public** ✅
3. Clic **"Create repository"**
4. En la siguiente página clic en **"uploading an existing file"**
5. Arrastra todos los archivos:
   - ✅ `index.html`
   - ✅ `styles.css`
   - ✅ `app.js`
   - ✅ `jsonbin-config.js` *(con tus credenciales)*
   - ✅ `emailjs-config.js` *(con tus credenciales)*
   - ✅ `README.md`
   - ✅ `.gitignore`
6. Commit message: `Versión inicial` → **"Commit changes"**

### Opción B — Terminal

```bash
cd los-elegidos-github
git init
git add .
git commit -m "Versión inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/los-elegidos.git
git push -u origin main
```

---

## PASO 4: Activar GitHub Pages (1 minuto)

1. Repositorio → **"Settings"** → **"Pages"**
2. **Source:** Branch `main`, Folder `/ (root)`
3. **"Save"**
4. Espera 1-2 min → aparece la URL:
   ```
   https://TU_USUARIO.github.io/los-elegidos/
   ```
5. 🎉 **¡Listo!** Comparte con tus estudiantes

---

## 📁 Estructura del proyecto

```
los-elegidos/
├── index.html           # 8 pantallas: welcome, registro, login,
│                        #  recuperar, pin-sent, lecciones,
│                        #  pregunta, lección-completa, ranking
├── styles.css           # Estilos + animaciones
├── app.js               # Lógica + preguntas + PIN + Email
├── jsonbin-config.js    # Credenciales BD (EDITAR)
├── emailjs-config.js    # Credenciales email (EDITAR)
├── README.md
└── .gitignore
```

---

## 🎮 Flujo completo del juego

```
┌─────────────────────────┐
│   1. Ingresa DNI        │
└───────────┬─────────────┘
            │
            ▼
    ¿Existe en la BD?
    ┌───────┴────────┐
    │                │
   NO               SÍ
    │                │
    ▼                ▼
┌───────────┐  ┌──────────────────┐
│ REGISTRO  │  │ LOGIN CON PIN    │
│ - Nombre  │  │                  │
│ - Email   │  │  ¿Olvidaste PIN? │
│ - PIN     │  │  │               │
│ - PIN x2  │  │  ▼               │
└─────┬─────┘  │  RECUPERAR       │
      │        │  (pedir email)   │
      │        │  │               │
      │        │  ▼               │
      │        │  Nuevo PIN       │
      │        │  enviado por     │
      │        │  correo 📧       │
      │        └──────┬───────────┘
      │               │
      └───────┬───────┘
              ▼
    ┌──────────────────────┐
    │  MENÚ DE LECCIONES   │
    │  (🔑 cambiar PIN)    │
    └──────────┬───────────┘
               │
               ▼
      Lección → 4 preguntas → ⭐
               │
               ▼
    ¿Deseas continuar?
    (Sí/No) → Lección siguiente
```

---

## 🔐 Detalles de seguridad

### ¿Cómo se guarda el PIN?

Ni siquiera el administrador puede ver los PINes reales. Al registrar o cambiar un PIN, se hace:

```
PIN "1234" + salt aleatorio único + SHA-256 → "a3f5b7c9d2e1..."
```

Solo se guarda el hash. Si alguien roba la BD, no puede recuperar los PINes originales.

### ¿Cómo funciona la recuperación?

1. El usuario olvida su PIN y hace clic en "¿Olvidaste tu PIN?"
2. Se le pide el **correo registrado**
3. El sistema verifica que el correo coincida con el del DNI
4. Genera un **nuevo PIN aleatorio de 4 dígitos**
5. Lo hashea y reemplaza el anterior en la BD
6. Envía el nuevo PIN al correo usando EmailJS
7. El usuario entra con el nuevo PIN y puede cambiarlo desde el menú (botón 🔑)

### Protecciones contra abuso

- ✅ **5 intentos máximos** de PIN antes de bloqueo temporal
- ✅ **Animación shake** al equivocarse
- ✅ **Correo verificado** — solo funciona con el correo exacto del registro
- ✅ **Advertencia de PINs débiles** (0000, 1234, 1111, etc.)

---

## 📊 Ver datos en JSONBin.io

Ve a **JSONBin → BINS → los-elegidos**. Cada participante se ve así:

```json
{
  "dni": "12345678",
  "nombre": "Juan Pérez García",
  "email": "juan@upeu.edu.pe",
  "pinHash": "a3f5b7c9d2e1...",     ← hash irreversible
  "salt": "x7h2k9m4n1...",          ← único por usuario
  "totalScore": 240,
  "totalStars": 24,
  "lessonsCompleted": [1,2,3,4,5,6],
  "lessonScores": { ... },
  "registeredAt": "2026-05-03T...",
  "lastActive": "2026-05-09T..."
}
```

Clic **"DOWNLOAD"** para exportar todo el JSON.

---

## 🆘 Solución de problemas

### "⚠️ EmailJS no está configurado"
→ Revisa que hayas completado los 3 valores en `emailjs-config.js`.
→ Valores NO deben tener texto "PEGA_AQUI".

### El correo no llega
→ Revisa la carpeta de **spam/no deseado**.
→ Verifica que el template de EmailJS use las variables `{{to_email}}`, `{{to_name}}`, `{{new_pin}}`.
→ Prueba primero desde el panel de EmailJS con "Test It".

### "No se pudo enviar el correo"
→ Puede ser que alcanzaste el límite gratuito (200/mes). Revisa tu dashboard de EmailJS.
→ Tu servicio de Gmail puede estar desconectado. Re-conéctalo en EmailJS.

### "El correo no coincide con el registrado"
→ El usuario escribió un correo diferente al que puso al registrarse.
→ Si realmente no recuerda el correo, el admin debe borrarlo de la BD y que vuelva a registrarse.

### Un estudiante olvidó su correo Y su PIN
→ Como admin, entra a JSONBin → borra el participante → que se vuelva a registrar.

### GitHub Pages no muestra el sitio
→ Repo debe ser **público**.
→ Settings → Pages: rama `main`, carpeta `/ (root)`.
→ Espera 2 min y refresca con `Ctrl+F5`.

### "⚠️ Error de conexión" al inicio
→ Revisa `jsonbin-config.js`: API_KEY y BIN_ID correctos.
→ El Bin debe contener `{ "participants": [] }`.

---

## 🔧 Personalización

### Cambiar las preguntas
En `app.js`, edita el array `LESSONS`. Cada pregunta:
```javascript
{
  question: "Tu pregunta",
  verse: "Libro X:Y",
  options: ["A", "B", "C", "D"],
  correct: 1,              // 0 = primera opción
  explanation: "Explicación bíblica"
}
```

### Cambiar intentos máximos
En `app.js`:
```javascript
const MAX_LOGIN_ATTEMPTS = 5;   // cambiar a 3 si quieres más estricto
```

### Cambiar colores
Al inicio de `styles.css`:
```css
:root {
  --gold: #c9a961;
  --burgundy: #6b2737;
}
```

### Personalizar correo
Edita el template en el panel de EmailJS — cualquier cambio se refleja automáticamente (no necesitas re-subir código).

---

## 📈 Límites de los planes gratuitos

| Servicio | Límite gratis | Suficiente para |
|---|---|---|
| **JSONBin.io** | 10,000 req/mes, 100 KB por bin | ~500 usuarios × 20 acciones |
| **EmailJS** | 200 emails/mes | ~200 recuperaciones de PIN |
| **GitHub Pages** | 100 GB/mes tráfico | Cientos de miles de visitas |

Para Revival Week con 500 participantes (~5% pedirá recuperar PIN = 25 emails), **los 3 planes gratuitos son más que suficientes**.

---

## ✝️ Crédito

Material basado en el curso "Los Elegidos" del Pr. Tavito Cevallos para el **Revival Week 2026** de la Universidad Peruana Unión (UPeU) - Villa Chullunquiani.

Desarrollado con ❤️ para la gloria de Dios.
