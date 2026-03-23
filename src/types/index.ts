export interface Message {
	role: 'user' | 'assistant';
	content: string;
}

export interface ChatSession {
	id: string;
	title: string;
	messages: Message[];
	createdAt: number;
	updatedAt: number;
}

export interface ChatRequest {
	messages: Message[];
	temperature?: number;
	maxTokens?: number;
}

export interface ChatResponse {
	success: boolean;
	data?: {
		id: string;
		object: string;
		created: number;
		model: string;
		choices: {
			index: number;
			message: Message;
			finishReason: string;
		}[];
		usage?: {
			promptTokens: number;
			completionTokens: number;
			totalTokens: number;
		};
	};
	error?: {
		message: string;
		details?: unknown;
	};
}
