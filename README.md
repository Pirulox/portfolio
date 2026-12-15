<div align="center">

# 💻 Portfolio de Izan — un escritorio que se explora

**Mi portfolio no es una web con secciones: es un escritorio. Haz scroll para acercarte, abre el portátil para ver mi trabajo y habla con mi asistente de IA desde el móvil.**

![Astro](https://img.shields.io/badge/Astro-6-BC52EE?logo=astro&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger%20%2B%20Flip-88CE02?logo=greensock&logoColor=white)
![Groq](https://img.shields.io/badge/IA-Groq-F55036)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel)

![Escritorio del portfolio](docs/screenshots/02-escritorio.png)

</div>

---

## ✨ Lo más importante: dos cosas que no te debes perder

> En el escritorio hay **dos botones `+` que parpadean**. Son la puerta a todo el contenido.

| | Qué es | Dónde está | Qué pasa al pulsarlo |
| :-: | :-- | :-- | :-- |
| 💻 | **El portátil** | `+` sobre el trackpad | La cámara se acerca a la pantalla y puedes usar un escritorio tipo macOS: carpetas, navegador, dock… |
| 📱 | **El móvil** | `+` sobre el iPhone, abajo en el centro | Se abre un chat estilo iMessage con un asistente de IA que responde sobre mí |

Todo mi currículum (sobre mí, experiencia, formación, proyectos, skills y contacto) está **dentro del portátil**. No hay otra web aparte.

---

## 🎬 Paso a paso

### 1. Haz scroll: la cámara se aleja

Al entrar estás muy cerca del portátil. Con el scroll la cámara se aleja hasta mostrar todo el escritorio (animación con GSAP ScrollTrigger).

![Inicio con zoom](docs/screenshots/01-inicio-zoom.png)

### 2. Pulsa el `+` del portátil 💻

La cámara se acerca a la pantalla y te quedas ahí, sin pasar a pantalla completa. Desde esa distancia puedes **interactuar con el ordenador**:

- **Carpetas del escritorio:** Sobre mí · Experiencia · Formación · Proyectos · Skills · Contacto.
- **Dock inferior:** pasa el ratón por los iconos para ver su nombre (estilo macOS). El navegador abre mis repositorios de GitHub y LinkedIn.
- **Ventanas:** puedes abrir varias carpetas a la vez y **arrastrarlas** por la barra de título para colocarlas donde quieras.
- **Volver:** botón `←` arriba a la izquierda, o la tecla `Esc`.

![Escritorio del portátil](docs/screenshots/03-portatil.png)

Ejemplo con la carpeta **Proyectos**:

![Carpeta de proyectos](docs/screenshots/04-carpeta-proyectos.png)

### 3. Pulsa el `+` del móvil 📱

Se abre un chat estilo iMessage con un **asistente de IA** que conoce mi trayectoria, mis proyectos y mis tecnologías. Puedes escribir lo que quieras o usar las preguntas sugeridas.

![Móvil](docs/screenshots/05-movil.png)

![Chat con el asistente](docs/screenshots/06-movil-chat.png)

Pulsa **‹ Escritorio** para volver.

---

## 🛠️ Tecnologías

| Para qué | Qué uso |
| :-- | :-- |
| Framework | [Astro](https://astro.build) 6 |
| Animaciones | [GSAP](https://gsap.com) — `ScrollTrigger` (zoom con el scroll) y `Flip` |
| Asistente de IA | [Groq](https://groq.com) (API compatible con OpenAI, modelo `openai/gpt-oss-20b`) |
| Backend del chat | Función serverless de Vercel (`api/chat.ts`) |

La clave de la IA **nunca llega al navegador**: el chat llama a `/api/chat` y es el servidor quien habla con Groq. Además tiene límite de mensajes por IP.

---

## 🚀 Ejecutarlo en local

Necesitas Node.js `>= 22.12`.

```sh
git clone https://github.com/Pirulox/portfolio.git
cd portfolio
npm install
cp .env.example .env     # y añade tu clave de Groq (ver abajo)
npm run dev              # http://localhost:4321
```

### Configurar el asistente de IA

1. Crea una clave gratuita en [console.groq.com/keys](https://console.groq.com/keys).
2. Pégala en `.env`:

```env
AI_BASE_URL=https://api.groq.com/openai/v1
AI_API_KEY=tu-clave-aqui
AI_MODEL=openai/gpt-oss-20b
AI_REASONING_EFFORT=low
```

> Sin clave, todo el portfolio funciona igual; solo el chat del móvil no responderá.
> `.env` está en `.gitignore`: no lo subas nunca al repositorio.

### Comandos

| Comando | Acción |
| :-- | :-- |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Compila el sitio a `./dist/` |
| `npm run preview` | Previsualiza la compilación |

---

## 🗂️ Estructura

```text
├── api/chat.ts                  # Función serverless (Vercel): POST /api/chat
├── public/images/desk.webp      # Foto del escritorio
├── docs/screenshots/            # Capturas de este README
└── src/
    ├── components/
    │   ├── Desk.astro           # Escena: zoom con scroll, portátil y escritorio del sistema
    │   └── Phone.astro          # Móvil con el chat estilo iMessage
    ├── data/portfolio.ts        # Todo el contenido (proyectos, experiencia, skills…)
    ├── server/chat-handler.ts   # Lógica del chatbot, independiente del hosting
    └── pages/index.astro
```

Para cambiar mi información (proyectos, experiencia, skills, enlaces) solo hay que editar `src/data/portfolio.ts`: el escritorio y el asistente de IA leen de ahí.

---

## 📬 Contacto

- GitHub: [@Pirulox](https://github.com/Pirulox)
- LinkedIn: [izan-ruiz-morer-a4352b455](https://www.linkedin.com/in/izan-ruiz-morer-a4352b455)
