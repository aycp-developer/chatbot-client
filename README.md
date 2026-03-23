# AI Chatbot Client

Aplicación de chat interactiva con IA construida con React, TypeScript y Vite.

## Características

- **Chat interactivo**: Interfaz de conversación fluida con el asistente de IA
- **Gestión de sesiones**: Multiple conversaciones guardadas automáticamente
- **Historial persistente**: Las sesiones se almacenan en localStorage
- **Diseño responsivo**: Adaptable a dispositivos móviles y escritorio
- **Estados de carga**: Indicadores visuales durante el procesamiento

## Tecnologías

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y servidor de desarrollo
- **SCSS** - Preprocesador CSS

## Estructura del Proyecto

```
src/
├── components/       # Componentes React
│   ├── ChatContainer.tsx   # Contenedor principal
│   ├── ChatInput.tsx       # Campo de entrada de mensajes
│   ├── MessageBubble.tsx   # Visualización de mensajes
│   ├── Sidebar.tsx         # Navegación de sesiones
│   └── Icons.tsx           # Componentes de iconos
├── hooks/            # Hooks personalizados
│   └── useChatHistory.ts   # Gestión de historial de chats
├── services/         # Servicios externos
│   └── api.ts        # Comunicación con el backend
├── styles/           # Estilos SCSS
└── types/            # Definiciones de tipos TypeScript
    └── index.ts      # Interfaces del dominio
```

## Requisitos Previos

- Node.js 18+
- npm o yarn

## Instalación

```bash
npm install
```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Compila el proyecto para producción |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Ejecuta el linter |

## Variables de Entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `VITE_API_URL` | URL del servidor API | `/api` |

## Configuración de la API

El cliente se conecta a un backend que debe exponer los siguientes endpoints:

### POST /api/chat

Envía mensajes al modelo de IA.

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Hola" },
    { "role": "assistant", "content": "Hola, ¿en qué puedo ayudarte?" }
  ],
  "temperature": 0.7,
  "maxTokens": 2048
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "object": "chat.completion",
    "created": 1234567890,
    "model": "gpt-4",
    "choices": [{
      "index": 0,
      "message": { "role": "assistant", "content": "..." },
      "finishReason": "stop"
    }]
  }
}
```

### GET /api/health

Verifica disponibilidad del servidor.

## Uso

1. Inicia el servidor de desarrollo: `npm run dev`
2. Abre el navegador en `http://localhost:5173`
3. Escribe un mensaje y presiona Enter o clic en enviar
4. Usa la barra lateral para cambiar entre conversaciones o crear nuevas