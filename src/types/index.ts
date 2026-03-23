/**
 * Representa un mensaje en el chat.
 */
export interface Message {
	/** Rol del mensaje: 'user' para usuario, 'assistant' para el bot */
	role: 'user' | 'assistant';
	/** Contenido textual del mensaje */
	content: string;
}

/**
 * Representa una sesión de chat con su historial de mensajes.
 */
export interface ChatSession {
	/** Identificador único de la sesión */
	id: string;
	/** Título de la sesión (primeros 40 caracteres del primer mensaje del usuario) */
	title: string;
	/** Array de mensajes intercambiados en esta sesión */
	messages: Message[];
	/** Timestamp de creación de la sesión */
	createdAt: number;
	/** Timestamp de la última actualización */
	updatedAt: number;
}

/**
 * Solicitud enviada al endpoint de chat.
 */
export interface ChatRequest {
	/** Historial de mensajes para enviar al modelo */
	messages: Message[];
	/** Temperatura para la generación (0-2, opcional) */
	temperature?: number;
	/** Límite máximo de tokens (opcional) */
	maxTokens?: number;
}

/**
 * Respuesta recibida del endpoint de chat.
 */
export interface ChatResponse {
	/** Indica si la solicitud fue exitosa */
	success: boolean;
	/** Datos de la respuesta del modelo (si success es true) */
	data?: {
		/** ID de la respuesta */
		id: string;
		/** Tipo de objeto */
		object: string;
		/** Timestamp de creación */
		created: number;
		/** Nombre del modelo utilizado */
		model: string;
		/** Array de elecciones/respuestas del modelo */
		choices: {
			/** Índice de la elección */
			index: number;
			/** Mensaje generado */
			message: Message;
			/** Razón de finalización */
			finishReason: string;
		}[];
		/** Estadísticas de uso de tokens (opcional) */
		usage?: {
			promptTokens: number;
			completionTokens: number;
			totalTokens: number;
		};
	};
	/** Información de error (si success es false) */
	error?: {
		/** Mensaje de error */
		message: string;
		/** Detalles adicionales del error (opcional) */
		details?: unknown;
	};
}
