export interface ChatReference {
    id: string;
    title: string;
    url?: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    createdAt: string;
    references?: ChatReference[];
}