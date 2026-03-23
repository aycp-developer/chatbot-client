import { PlusIcon, FolderIcon, TrashIcon, XIcon } from './Icons';
import type { ChatSession } from '../types';
import '../styles/Sidebar.scss';

/**
 * Propiedades del componente Sidebar.
 */
interface SidebarProps {
	/** Lista de sesiones de chat disponibles */
	sessions: ChatSession[];
	/** ID de la sesión actualmente seleccionada */
	currentSessionId: string | null;
	/** Callback para seleccionar una sesión */
	onSelectSession: (id: string) => void;
	/** Callback para crear una nueva sesión */
	onNewChat: () => void;
	/** Callback para eliminar una sesión */
	onDeleteSession: (id: string) => void;
	/** Callback para abrir configuración (opcional) */
	onSettings?: () => void;
	/** Callback para cerrar la barra lateral (opcional) */
	onClose?: () => void;
}

/**
 * Barra lateral de navegación del chatbot.
 * Muestra el listado de chats y permite gestionarlos.
 */
const Sidebar = ({
	sessions,
	currentSessionId,
	onSelectSession,
	onNewChat,
	onDeleteSession,
	onClose
}: SidebarProps) => {
	return (
		<aside className="sidebar">
			<div className="sidebar__header">
				<div className="sidebar__header-left">
					<svg className="sidebar__logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
						<path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" />
						<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
						<path d="M8 21v-4a4 4 0 0 1 8 0v4" />
					</svg>
					<span className="sidebar__title">AI Chatbot</span>
				</div>
				{onClose && (
					<button className="sidebar__close" onClick={onClose} aria-label="Cerrar menú">
						<XIcon />
					</button>
				)}
			</div>

			<div className="sidebar__content">
				<div className="sidebar__section">
					<div className="sidebar__section-title">HISTORIAL DE CHATS</div>
					<nav className="sidebar__nav">
						<button
							className="sidebar__nav-item"
							onClick={onNewChat}
						>
							<PlusIcon />
							<span>Nuevo Chat</span>
						</button>
						{sessions.map((session) => (
							<button
								key={session.id}
								className={`sidebar__chat-item ${session.id == currentSessionId ? 'sidebar__chat-item--active' : ''}`}
								onClick={() => onSelectSession(session.id)}
							>
								<FolderIcon />
								<span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
									{session.title}
								</span>
								<button
									className="sidebar__chat-delete"
									onClick={(e) => {
										e.stopPropagation();
										onDeleteSession(session.id);
									}}
									aria-label="Delete chat"
								>
									<TrashIcon />
								</button>
							</button>
						))}
					</nav>
				</div>
			</div>
		</aside>
	);
};

export default Sidebar;