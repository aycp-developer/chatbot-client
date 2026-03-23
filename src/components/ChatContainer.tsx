import { useState, useRef, useCallback, useEffect } from 'react';
import Sidebar from './Sidebar';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { MenuIcon } from './Icons';
import useChatHistory from '../hooks/useChatHistory';
import { sendMessage } from '../services/api';
import type { Message } from '../types';
import '../styles/ChatContainer.scss';

/**
 * Contenedor principal del chat.
 * Gestiona el estado de mensajes, sesiones y comunicación con la API.
 */
const ChatContainer = () => {
	const {
		sessions,
		currentSession,
		currentSessionId,
		createNewSession,
		selectSession,
		addMessageToCurrentSession,
		deleteSession,
	} = useChatHistory();

	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const messagesEndRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [currentSession?.messages, isLoading]);

	const handleSendMessage = useCallback(async (content: string) => {
		if (!content.trim() || isLoading) return;

		const userMessage: Message = { role: 'user', content: content.trim() };
		const currentMessages = currentSession?.messages || [];
		const messagesWithUser = [...currentMessages, userMessage];

		setError(null);
		setIsLoading(true);

		try {
			addMessageToCurrentSession(userMessage);

			const response = await sendMessage({ messages: messagesWithUser });

			if (response.success && response.data) {
				const assistantMessage = response.data.choices[0]?.message;
				if (assistantMessage) {
					addMessageToCurrentSession(assistantMessage);
				}
			} else {
				setError(response.error?.message || 'Failed to get response');
			}
		} catch {
			setError('Failed to connect to the server');
		} finally {
			setIsLoading(false);
		}
	}, [isLoading, currentSession, addMessageToCurrentSession]);

	const handleNewChat = useCallback(() => {
		createNewSession();
		setIsSidebarOpen(false);
	}, [createNewSession]);

	const handleSelectSession = useCallback((id: string) => {
		selectSession(id);
		setIsSidebarOpen(false);
	}, [selectSession]);

	const toggleSidebar = useCallback(() => {
		setIsSidebarOpen(true);
	}, []);

	const closeSidebar = useCallback(() => {
		setIsSidebarOpen(false);
	}, []);

	const messages = currentSession?.messages || [];

	return (
		<div className="layout">
			<div className="layout__sidebar">
				<Sidebar
					sessions={sessions}
					currentSessionId={currentSessionId}
					onSelectSession={handleSelectSession}
					onNewChat={handleNewChat}
					onDeleteSession={deleteSession}
				/>
			</div>
			<div className="layout__main">
				<div className="layout__mobile-header">
					<button className="layout__menu-btn" onClick={toggleSidebar} aria-label="Open menu">
						<MenuIcon />
					</button>
					<span className="layout__title">AI Chatbot</span>
				</div>
				{isSidebarOpen && (
					<div className="layout__mobile-overlay">
						<div className="layout__mobile-sidebar">
							<Sidebar
								sessions={sessions}
								currentSessionId={currentSessionId}
								onSelectSession={handleSelectSession}
								onNewChat={handleNewChat}
								onDeleteSession={deleteSession}
								onClose={closeSidebar}
							/>
						</div>
						<div className="layout__mobile-overlay-bg" onClick={closeSidebar} />
					</div>
				)}
				<div className="chat-area">
					{error && (
						<div className="chat-area__error">
							<svg className="chat-area__error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
								<circle cx="12" cy="12" r="10" />
								<line x1="12" y1="8" x2="12" y2="12" />
								<line x1="12" y1="16" x2="12.01" y2="16" />
							</svg>
							{error}
						</div>
					)}
					<div className="chat-area__messages">
						{messages.length === 0 ? (
							<div className="chat-area__empty">
								<div className="chat-area__empty-icon">
									<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
										<path d="M12 8V4H8" />
										<rect width="16" height="12" x="4" y="8" rx="2" />
										<path d="M2 14h2" />
										<path d="M20 14h2" />
										<path d="M15 13v2" />
										<path d="M9 13v2" />
									</svg>
								</div>
								<h2 className="chat-area__empty-title">¿Cómo puedo ayudarte hoy?</h2>
								<p className="chat-area__empty-text">Envía un mensaje para comenzar a converzar con el asistente de IA</p>
							</div>
						) : (
							<>
								{messages.map((message, index) => (
									<MessageBubble key={index} message={message} />
								))}
								{isLoading && (
									<div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', color: '#6b6b6b', fontSize: '0.875rem' }}>
										<span>Thinking...</span>
									</div>
								)}
								<div ref={messagesEndRef} />
							</>
						)}
					</div>
					<ChatInput onSend={handleSendMessage} isLoading={isLoading} />
				</div>
			</div>
		</div>
	);
};

export default ChatContainer;