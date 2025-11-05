import { useCallback, useState } from 'react';
import type { ChatMessage } from '../types';

const seedMessages: ChatMessage[] = [
    {
        id: 'intro-1',
        role: 'assistant',
        content:
            'Xin chào! Mình là trợ lý AI chuyên luật giao thông. Bạn muốn tra cứu quy định hay xử lý tình huống nào?',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'intro-2',
        role: 'assistant',
        content:
            'Gợi ý: “Mức phạt khi không đội mũ bảo hiểm?” | “Thủ tục sang tên xe máy?” | “Quy định nồng độ cồn 2024?”',
        createdAt: new Date().toISOString(),
    },
];

export function useChat() {
    const [messages, setMessages] = useState<ChatMessage[]>(seedMessages);
    const [isThinking, setIsThinking] = useState(false);

    const sendMessage = useCallback((content: string) => {
        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content,
            createdAt: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsThinking(true);

        setTimeout(() => {
            const assistantMessage: ChatMessage = {
                id: crypto.randomUUID(),
                role: 'assistant',
                content:
                    'Tính năng gọi API đang được cấu hình. Bạn có thể tích hợp backend để trả về nội dung thực tế dựa trên câu hỏi của người dùng.',
                createdAt: new Date().toISOString(),
                references: [
                    { id: 'ref-1', title: 'Nghị định 100/2019/NĐ-CP' },
                    { id: 'ref-2', title: 'Thông tư 15/2022/TT-BCA' },
                ],
            };

            setMessages((prev) => [...prev, assistantMessage]);
            setIsThinking(false);
        }, 1200);
    }, []);

    return { messages, sendMessage, isThinking };
}