import { useState, useCallback, useEffect, useRef } from 'react';
import type { ChatSession, Message } from '../types';

const STORAGE_KEY = 'chatbot-sessions';

/**
 * Genera un identificador único basado en timestamp y número aleatorio.
 * @returns Cadena única de identificación
 */
const generateId = (): string => {
	return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Hook personalizado para gestionar el historial de chats.
 * Maneja sesiones, mensajes y almacenamiento en localStorage.
 */
const useChatHistory = () => {
	/**
	 * Crea una nueva sesión de chat con valores iniciales.
	 * @returns Objeto ChatSession con datos por defecto
	 */
	const createInitialSession = (): ChatSession => ({
		id: generateId(),
		title: 'Nuevo Chat',
		messages: [],
		createdAt: Date.now(),
		updatedAt: Date.now(),
	});

	/**
	 * Recupera las sesiones almacenadas en localStorage.
	 * @returns Objeto con sesiones y el ID de la sesión inicial
	 */
	const getStoredSessions = (): { sessions: ChatSession[]; initialSessionId: string | null } => {
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (stored) {
				const sessions: ChatSession[] = JSON.parse(stored);
				const sessionsWithMessages = sessions.filter(s => s.messages.length > 0);
				if (sessionsWithMessages.length > 0) {
					return { sessions: sessionsWithMessages, initialSessionId: sessionsWithMessages[0].id };
				}
			}
		} catch {
			// ignore
		}
		const newSession = createInitialSession();
		return { sessions: [newSession], initialSessionId: newSession.id };
	};

	const [sessions, setSessions] = useState<ChatSession[]>(() => getStoredSessions().sessions);
	const [currentSessionId, setCurrentSessionId] = useState<string | null>(() => getStoredSessions().initialSessionId);
	const currentSessionIdRef = useRef<string | null>(currentSessionId);

	useEffect(() => {
		currentSessionIdRef.current = currentSessionId;
	}, [currentSessionId]);

	const currentSession = sessions.find(s => s.id == currentSessionId) || null;

	useEffect(() => {
		try {
			const sessionsWithMessages = sessions.filter(s => s.messages.length > 0);
			localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionsWithMessages));
		} catch {
			// ignore
		}
	}, [sessions]);

	/**
	 * Crea una nueva sesión de chat y la establece como actual.
	 * Elimina la sesión actual si no tiene mensajes.
	 */
	const createNewSession = useCallback(() => {
		const newSession = createInitialSession();
		setSessions(prev => {
			const currentId = currentSessionIdRef.current;
			const currentSessionData = prev.find(s => s.id == currentId);
			const shouldDeleteCurrent = currentSessionData && currentSessionData.messages.length === 0;
			const filtered = shouldDeleteCurrent
				? prev.filter(s => s.id != currentId)
				: prev;
			return [newSession, ...filtered];
		});
		setCurrentSessionId(newSession.id);
	}, []);

	/**
	 * Cambia la sesión actual por la especificada.
	 * @param sessionId - ID de la sesión a seleccionar
	 */
	const selectSession = useCallback((sessionId: string) => {
		setCurrentSessionId(sessionId);
	}, []);

	/**
	 * Añade un mensaje a la sesión actual y actualiza el título si es la primera mensaje.
	 * @param message - Mensaje a añadir (user o assistant)
	 * @returns Array de mensajes actualizado
	 */
	const addMessageToCurrentSession = useCallback((message: Message): Message[] => {
		let updatedMessages: Message[] = [];
		setSessions(prev => prev.map(session => {
			if (session.id != currentSessionId) return session;
			updatedMessages = [...session.messages, message];
			const title = session.title == 'Nuevo Chat'
				? message.content.slice(0, 40) + (message.content.length > 40 ? '...' : '')
				: session.title;
			return { ...session, messages: updatedMessages, title, updatedAt: Date.now() };
		}));
		return updatedMessages;
	}, [currentSessionId]);

	/**
	 * Limpia los mensajes de la sesión actual y restaura el título por defecto.
	 */
	const clearCurrentSession = useCallback(() => {
		setSessions(prev => prev.map(session =>
			session.id == currentSessionId
				? { ...session, messages: [], title: 'Nuevo Chat', updatedAt: Date.now() }
				: session
		));
	}, [currentSessionId]);

	/**
	 * Elimina una sesión por su ID. Si es la sesión actual, cambia a otra o crea una nueva.
	 * @param sessionId - ID de la sesión a eliminar
	 */
	const deleteSession = useCallback((sessionId: string) => {
		setSessions(prev => {
			const filtered = prev.filter(s => s.id != sessionId);
			const currentId = currentSessionIdRef.current;
			if (currentId == sessionId) {
				if (filtered.length > 0) {
					setCurrentSessionId(filtered[0].id);
				} else {
					const newSession = createInitialSession();
					setCurrentSessionId(newSession.id);
					return [newSession];
				}
			}
			return filtered;
		});
	}, []);

	return {
		sessions,
		currentSession,
		currentSessionId,
		createNewSession,
		selectSession,
		addMessageToCurrentSession,
		clearCurrentSession,
		deleteSession,
	};
};

export default useChatHistory;