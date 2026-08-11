# Minecraft 12.08 (con mucho amor) 💖

> Un regalo de mesiversario hecho como interfaz de Minecraft.
> Ella encontró esta versión de mí, y nadie más la volverá a tener.

---

## Descripción

Interfaz completamente funcional que replica el menú principal de Minecraft, personalizado como regalo de 2 meses de aniversario. Incluye:

- **Menú principal** idéntico al de Minecraft con logo, splash texts aleatorios y botones funcionales
- **3 mundos seleccionables:**
  - **Logros** — Momentos juntos como logros desbloqueables estilo Minecraft
  - **Para que nunca lo olvides** — Mensajes lindos en formato de chat de Minecraft con timestamps
  - **Carta** — Carta de amor escrita dentro de un libro de Minecraft con paso de páginas
- **Multijugador (easter egg)** — "Servidor local detectado" con "Jugadora conectada: Ella"
- **Opciones** — Cambio de idioma en tiempo real (ES/EN/HU/IT), dificultad del amor, música
- **Créditos** — Scroll automático estilo Minecraft con dedicación
- **Pantalla de muerte** — Al dar "Salir" aparece "Has muerto" con "Puntuación: Amor infinito"
- **F3 overlay (easter egg)** — Presionar F3 muestra coordenadas de amor

## Estructura del proyecto

```
regalo-segundo-mes/
├── index.html              ← App completa (single-page, todas las pantallas)
├── abrir.bat               ← Launcher Windows (abre en pantalla completa)
├── css/
│   ├── style.css           ← Estética principal de Minecraft
│   ├── book.css            ← Estilo del libro de la carta
│   ├── logros.css          ← Panel de logros
│   └── recuerdos.css       ← Chat estilo Minecraft
├── js/
│   ├── translations.js     ← Datos de 4 idiomas embebidos (funciona offline)
│   ├── lang.js             ← Sistema de idiomas (carga JSON o usa embebidos)
│   └── main.js             ← Lógica principal: navegación, sonidos, easter eggs
├── lang/
│   ├── es.json             ← Español
│   ├── en.json             ← Inglés
│   ├── hu.json             ← Húngaro
│   └── it.json             ← Italiano
└── assets/
    ├── fonts/              ← ⚠️ PON AQUÍ la fuente Minecraftia
    ├── img/                ← Para tus capturas y fotos
    └── sounds/             ← (Opcional) Sonidos custom
```

## Setup rápido

### 1. Fuente Minecraftia (IMPORTANTE)

1. Descarga la fuente desde [dafont.com/minecraftia](https://www.dafont.com/es/minecraftia.font)
2. Pon el archivo `Minecraftia-Regular.ttf` en `assets/fonts/`
3. Sin esta fuente, se usará una fuente monoespaciada de fallback

### 2. Probar

**Windows:** Doble click en `abrir.bat`

**Cualquier sistema:** Abre `index.html` en tu navegador (Chrome/Edge/Firefox)

Para experiencia completa, abre en pantalla completa (F11 o usar el .bat)

### 3. Servidor local (opcional, para desarrollo)

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

Luego abre `http://localhost:8080`

## Personalización

### Cambiar el nombre del remitente

En `js/main.js`, busca `Tu Nombre` en la función `renderRecuerdos()` y cámbialo por tu nombre.

### Escribir la carta

Edita las claves `book.page1_content` hasta `book.page8_content` en `lang/es.json`. Cada clave es el contenido de una página del libro. También puedes añadir más páginas añadiendo entradas en el array `bookPages` de `js/main.js`.

### Personalizar los mensajes del chat

Edita las claves `recuerdos.r1` hasta `recuerdos.r12` en `lang/es.json`. Cada una tiene un `date`, `time` y `type` que se configuran en el array `recuerdosData` de `js/main.js`.

### Agregar fotos/capturas

Los logros soportan imágenes. Modifica `renderLogros()` en `main.js` para añadir un elemento `<img>` dentro de cada `.logro-item`.

### Sonidos custom

El proyecto incluye sonidos sintetizados con Web Audio API. Si quieres sonidos reales de Minecraft:
1. Pon archivos `.ogg` en `assets/sounds/`
2. Modifica las funciones `playClickSound()`, `playBookSound()` y `playAchievementSound()` en `main.js` para reproducirlos

### Splash texts

Edita el array `splashTexts` en `js/main.js`. Aparecen aleatoriamente debajo del logo cada vez que vuelves al menú.

### Loading tips

Edita el array `loadingTips` en `js/main.js`. Aparecen durante las transiciones de carga.

## Sistema de idiomas

- Funciona **offline** (los datos están embebidos en `translations.js`)
- Si se sirve desde un servidor HTTP, intenta cargar desde los JSON en `lang/`
- Si falla (file://), usa los datos embebidos automáticamente
- El idioma se guarda en `localStorage` y se recuerda entre sesiones

**Para añadir un nuevo idioma:**
1. Crea `lang/nuevo.json` con todas las claves
2. Añade los datos a `translations.js`
3. Añade un botón en el `#lang-selector` del HTML

## Easter eggs

| Easter egg | Cómo activarlo |
|---|---|
| Splash texts aleatorios | Vuelve al menú principal (aparecen diferentes cada vez) |
| Loading tips | Navega entre pantallas (tips random en la barra de carga) |
| Multijugador romántico | Click en "Multijugador" → servidor con "Jugadora conectada: Ella" |
| Dificultad del amor | Opciones → Dificultad (Facil/Normal/Difícil/Extremo) |
| FOV fijo | Opciones → FOV dice "Corazón lleno" |
| Render Distance infinito | Opciones → Render Distance dice "Infinito km" |
| Créditos personalizados | Click en Créditos → scroll con dedicación y gracias |
| Pantalla de muerte | Click en "Salir" → "Has muerto... Puntuación: Amor infinito" |
| F3 debug overlay | Presiona F3 → muestra coordenadas, seed, días juntos, bioma |
| Seed 12.08 | Aparece como seed de los mundos y en F3 |
| Versión 12.08 | En el footer del menú: "Minecraft 12.08 (con mucho amor)" |
| Sonidos de Minecraft | Clicks, paso de página del libro, y logro desbloqueado |

## Tecnologías

- **HTML5** — Estructura SPA (single-page application)
- **CSS3** — Estética pixelada de Minecraft con gradientes
- **JavaScript** vanilla — Sin frameworks, sin dependencias
- **Web Audio API** — Sonidos sintetizados (sin archivos de audio necesarios)
- **JSON** — Sistema de internacionalización

## Notas técnicas

- Funciona desde `file://` (sin servidor) gracias a las traducciones embebidas
- El `.bat` intenta abrir en Edge, Chrome o Firefox en modo kiosk
- Los sonidos se sintetizan con osciladores cuadrados (estilo retro/8-bit)
- La navegación usa transiciones con barra de carga estilo Minecraft
- Toda la UI usa el atributo `data-i18n` para internacionalización

---

*Para ella. Porque se lo merece todo. Y más.* 💙