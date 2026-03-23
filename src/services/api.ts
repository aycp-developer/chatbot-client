import type { ChatRequest, ChatResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Envía un mensaje al servidor y obtiene una respuesta del chat.
 * @param request - Objeto con mensajes y parámetros opcionales (temperature, maxTokens)
 * @returns Respuesta del chat con datos o error
 */
export const sendMessage = async (request: ChatRequest): Promise<ChatResponse> => {
	const response = await fetch(`${API_BASE_URL}/chat`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(request),
	});

	const data: ChatResponse = await response.json();
	return data;
};

/**
 * Verifica si el servidor está disponible.
 * @returns true si el servidor responde correctamente, false en caso contrario
 */
export const checkHealth = async (): Promise<boolean> => {
	try {
		const response = await fetch(`${API_BASE_URL}/health`);

		return response.ok;
	} catch {
		return false;
	}
};