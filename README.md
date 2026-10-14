# 🌿 Junior Salud — Landing Page

Sitio web de **Junior Salud**, Clínica Especializada en Salud Mental ubicada en
Neiva, Huila (Colombia). Landing page estática, liviana y rápida, desplegada
**gratis** en **Cloudflare Workers** (Static Assets).

## ✨ Secciones del sitio

| Sección | Descripción |
|---|---|
| 🏠 Inicio | Presentación de la clínica y llamado a la acción |
| 👥 Nosotros | Quiénes somos y nuestra misión |
| 🩺 Servicios | Especialidades: Psiquiatría, Psiquiatría Pediátrica, Psicología, Neuropsicología, Terapia Ocupacional e Integración Sensorial |
| 💚 Valores | Los principios que guían la atención |
| 📞 Contacto | Dirección, horarios y teléfonos de la clínica |

También incluye `privacidad.html`: la página de **política de privacidad y
tratamiento de datos personales** (Ley 1581 de 2012).

## 📁 Estructura del proyecto

```
├── index.html        # Página principal
├── privacidad.html   # Política de privacidad
├── css/
│   └── styles.css    # Estilos del sitio
├── js/
│   └── main.js       # Interacciones (menú, navegación, año dinámico)
├── assets/
│   └── logo.png      # Logo de la clínica
├── wrangler.toml     # Configuración de despliegue en Cloudflare
└── .assetsignore     # Archivos que Cloudflare no debe servir
```

## 🚀 Despliegue en Cloudflare

Requisitos: [Node.js](https://nodejs.org) y una cuenta gratuita de
[Cloudflare](https://dash.cloudflare.com).

```bash
# 1. Instalar wrangler (solo la primera vez)
npm install -g wrangler

# 2. Iniciar sesión en Cloudflare
wrangler login

# 3. Desplegar (desde la raíz del proyecto)
wrangler deploy
```

Al finalizar, Cloudflare muestra la URL del sitio, algo como:
`https://<nombre-del-worker>.<tu-cuenta>.workers.dev`

### Probar en local antes de desplegar

```bash
wrangler dev
```

## 🔗 Proyecto relacionado

Este sitio complementa al chatbot de WhatsApp de la clínica:
[jeisoncasilima-rgb/Whatsapp-bot](https://github.com/jeisoncasilima-rgb/Whatsapp-bot)

---

Hecho con 💚 en Neiva, Huila.
