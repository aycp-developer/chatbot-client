import { UserIcon } from './Icons';
import type { Message } from '../types';
import '../styles/MessageBubble.scss';

/**
 * Propiedades del componente MessageBubble.
 */
interface MessageBubbleProps {
	/** Mensaje a mostrar */
	message: Message;
}

/**
 * Componente que renderiza un mensaje individual en el chat.
 * Muestra el contenido con el avatar correspondiente según el rol.
 */
const MessageBubble = ({ message }: MessageBubbleProps) => {
	return (
		<div className={`message-bubble message-bubble--${message.role}`}>
			<div className="message-bubble__avatar">
				<UserIcon />
			</div>
			<div className="message-bubble__content">
				{message.content}
			</div>
		</div>
	);
};

export default MessageBubble;