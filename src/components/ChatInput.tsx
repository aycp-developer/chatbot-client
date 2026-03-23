import { useState, useCallback } from 'react';
import type { KeyboardEvent, ChangeEvent } from 'react';
import { SendIcon } from './Icons';
import '../styles/ChatInput.scss';

/**
 * Propiedades del componente ChatInput.
 */
interface ChatInputProps {
	/** Callback ejecutado cuando se envía un mensaje */
	onSend: (message: string) => void;
	/** Indica si actualmente se está procesando una solicitud */
	isLoading: boolean;
}

/**
 * Componente de entrada de texto para el chat.
 * Permite al usuario escribir y enviar mensajes.
 */
const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
	const [message, setMessage] = useState('');

	const handleSubmit = useCallback(() => {
		if (!message.trim() || isLoading) return;
		onSend(message.trim());
		setMessage('');
	}, [message, isLoading, onSend]);

	const handleKeyDown = useCallback((e: KeyboardEvent<HTMLTextAreaElement>) => {
		if (e.key == 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSubmit();
		}
	}, [handleSubmit]);

	const handleChange = useCallback((e: ChangeEvent<HTMLTextAreaElement>) => {
		setMessage(e.target.value);
	}, []);

	return (
		<div className="chat-input">
			<div className="chat-input__container">
				<div className="chat-input__wrapper">
					<textarea
						className="chat-input__field"
						placeholder="Escribe tu mensaje..."
						value={message}
						onChange={handleChange}
						onKeyDown={handleKeyDown}
						rows={1}
						disabled={isLoading}
						aria-label="Message input"
					/>
				</div>
				<button
					className="chat-input__btn chat-input__btn-send"
					onClick={handleSubmit}
					disabled={!message.trim() || isLoading}
					aria-label="Send message"
				>
					{isLoading ? (
						<svg className="loading-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M21 12a9 9 0 11-6.219-8.56" />
						</svg>
					) : (
						<SendIcon />
					)}
				</button>
			</div>
		</div>
	);
};

export default ChatInput;