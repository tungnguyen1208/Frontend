export type MessageRole = 'user' | 'assistant';

export interface ChatCitation {
    id: string;
    label: string;
    href?: string;
}

export interface ChatMessage {
    id: string;
    role: MessageRole;
    content: string;
    createdAt: string;
    citations?: ChatCitation[];
}

export interface ChatSuggestion {
    id: string;
    title: string;
    description?: string;
    prompt: string;
}