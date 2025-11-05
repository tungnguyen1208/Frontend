export interface ChatRequestPayload {
    message: string;
    context?: string[];
}

export interface ChatResponsePayload {
    answer: string;
    citations?: Array<{ id: string; label: string; href?: string }>;
    warnings?: string[];
}

const API_URL = '/api/chat';

export async function requestChatCompletion(payload: ChatRequestPayload): Promise<ChatResponsePayload> {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const message = await safeReadError(response);
        throw new Error(message || 'Không thể gọi tới dịch vụ chatbot.');
    }

    return (await response.json()) as ChatResponsePayload;
}

async function safeReadError(response: Response) {
    try {
        const data = (await response.json()) as { error?: string };
        return data.error;
    } catch (error) {
        console.error('Không thể đọc nội dung lỗi từ dịch vụ chatbot:', error);
        return undefined;
    }
}