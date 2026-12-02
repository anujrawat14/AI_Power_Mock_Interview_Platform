"use client"

interface Message {
    id: string;
    content: string;
    isUser: boolean;
    timestamp: Date;
}

interface ChatContainerProps {
    messages: Message[];
    isLoading: boolean;
}
const ChatContainer = ({ messages, isLoading }: ChatContainerProps) => {
    return (
        <div>

        </div>
    )
}

export default ChatContainer
