import type { ChatRequest, ChatResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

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

export const checkHealth = async (): Promise<boolean> => {
	try {
		const response = await fetch(`${API_BASE_URL}/health`);

		return response.ok;
	} catch {
		return false;
	}
};