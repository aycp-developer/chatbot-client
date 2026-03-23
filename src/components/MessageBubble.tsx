import { UserIcon } from './Icons';
import type { Message } from '../types';
import '../styles/MessageBubble.scss';

interface MessageBubbleProps {
	message: Message;
}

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