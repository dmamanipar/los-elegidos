// ═══════════════════════════════════════════════════════════
// CONFIGURACIÓN DE JSONBIN.IO
// ═══════════════════════════════════════════════════════════
// 📋 INSTRUCCIONES RÁPIDAS (5 minutos):
//
// 1. Ve a https://jsonbin.io/ y crea una cuenta gratuita
//    (puedes usar Google o email)
//
// 2. Una vez dentro, ve al "API Keys" en el menú izquierdo
//    Copia tu "X-Master-Key" (empieza con $2a$10$...)
//
// 3. Crea un nuevo "bin":
//    - Clic en "Create a Bin"
//    - Pega este contenido JSON exacto: { "participants": [] }
//    - Dale a "Create"
//    - Copia el BIN ID que aparece (ej: 6762a1b2e41b4d34e4f8c3a1)
//
// 4. Pega ambos valores en las constantes de abajo
//    (entre comillas, como ejemplos)
//
// ═══════════════════════════════════════════════════════════

const JSONBIN_CONFIG = {
  // 🔑 Tu Master Key (empieza con $2a$10$...)
  API_KEY: "$2a$10$jpJS7fV1PZcofIzseUEf/e8PiNhTuPuD2B1IMWWDa0apCH3GKwPSW",

  // 🗂️ Tu Bin ID (string de 24 caracteres)
  BIN_ID: "69e28dedaaba8821970e49be"
};

// No modifiques lo que sigue ⬇️
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_CONFIG.BIN_ID}`;
