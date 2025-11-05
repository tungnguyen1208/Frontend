import { useCallback, useState } from 'react';
import type { ChatMessage } from '../types';

const seedMessages: ChatMessage[] = [
    {
        id: 'intro-welcome',
        role: 'assistant',
        content:
            'Xin chào! Tôi là trợ lý AI giúp bạn tra cứu luật giao thông đường bộ Việt Nam. Hãy mô tả tình huống hoặc câu hỏi bạn đang gặp phải.',
        createdAt: new Date().toISOString(),
        citations: [
            { id: 'intro-ref-1', label: 'Nghị định 100/2019/NĐ-CP' },
            { id: 'intro-ref-2', label: 'Nghị định 123/2021/NĐ-CP' },
        ],
    },
    {
        id: 'intro-guidance',
        role: 'assistant',
        content: [
            'Bạn có thể yêu cầu: "Mức phạt khi vượt đèn đỏ nội thành?"',
            '"Quy trình kiểm tra nồng độ cồn mới nhất?"',
            '"Checklist giấy tờ khi lái xe đường dài?"',
        ].join('\n'),
        createdAt: new Date().toISOString(),
    },
];

export function useChat() {
    const [messages, setMessages] = useState<ChatMessage[]>(seedMessages);
    const [isStreaming, setIsStreaming] = useState(false);

    const sendMessage = useCallback((content: string) => {
        const trimmed = content.trim();
        if (!trimmed) {
            return;
        }

        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content: trimmed,
            createdAt: new Date().toISOString(),
        };

        setMessages((previous) => [...previous, userMessage]);
        setIsStreaming(true);

            setTimeout(() => {
            const assistantMessage = buildAssistantReply(trimmed);
            setMessages((previous) => [...previous, assistantMessage]);
            setIsStreaming(false);
        }, 900);
    }, []);

    return { messages, sendMessage, isStreaming };
}

function buildAssistantReply(userContent: string): ChatMessage {
    const normalized = userContent.toLowerCase();
    const baseMessage = {
        id: crypto.randomUUID(),
        role: 'assistant' as const,
        createdAt: new Date().toISOString(),
    };

    if (normalized.includes('đèn đỏ')) {
        return {
            ...baseMessage,
            content:
                'Theo Điều 7 Nghị định 100/2019/NĐ-CP, vượt đèn đỏ là hành vi không chấp hành tín hiệu đèn giao thông. Đối với xe máy, mức phạt từ 600.000 đến 1.000.000 đồng và có thể bị tước giấy phép lái xe từ 1 đến 3 tháng. Với ô tô, mức phạt từ 4.000.000 đến 6.000.000 đồng, tước giấy phép từ 1 đến 3 tháng (tăng lên 2 đến 4 tháng nếu gây tai nạn). Hãy ghi nhận biển số, thời gian và chấp hành hiệu lệnh của lực lượng chức năng nếu được yêu cầu dừng xe.',
            citations: [
                { id: 'cit-traffic-light', label: 'Điều 7 Nghị định 100/2019/NĐ-CP', href: 'https://thuvienphapluat.vn/van-ban/Giao-thong-Van-tai/Nghi-dinh-100-2019-ND-CP-432001.aspx' },
                { id: 'cit-supplement', label: 'Điều 5.3 Nghị định 123/2021/NĐ-CP' },
            ],
        };
    }

    if (normalized.includes('nồng độ cồn')) {
        return {
            ...baseMessage,
            content:
                'Quy định hiện hành áp dụng mức phạt tuyệt đối với mọi nồng độ cồn. Với xe máy: ngay cả mức thấp nhất (<0,25 mg/lít khí thở) đã bị phạt 2.000.000 đến 3.000.000 đồng và tước giấy phép 10 tới 12 tháng. Với ô tô: mức phạt dao động từ 6.000.000 đồng đến 40.000.000 đồng tùy mức vượt ngưỡng, kèm tước giấy phép 10 tới 24 tháng. Khi bị kiểm tra, bạn cần hợp tác đo kiểm, ký biên bản và có quyền yêu cầu đo lại bằng thiết bị giám định.',
            citations: [
                { id: 'cit-alcohol', label: 'Điều 6, Điều 8 Nghị định 100/2019/NĐ-CP' },
                { id: 'cit-update', label: 'Điều 5 Nghị định 123/2021/NĐ-CP' },
            ],
        };
    }

    if (normalized.includes('bằng lái') || normalized.includes('giấy phép') || normalized.includes('gplx')) {
        return {
            ...baseMessage,
            content:
                'Khi quên bằng lái, bạn bị xử phạt từ 200.000 đến 400.000 đồng đối với xe máy, 200.000 đến 400.000 đồng với ô tô nếu có giấy phép nhưng không mang theo. Nếu chưa từng được cấp giấy phép phù hợp, mức phạt tăng lên 1.000.000 đến 12.000.000 đồng tùy loại xe. Bạn có thể nộp phạt và xuất trình giấy phép sau tại cơ quan xử lý theo hướng dẫn ghi trong biên bản.',
            citations: [
                { id: 'cit-license', label: 'Điều 21 Nghị định 100/2019/NĐ-CP' },
            ],
        };
    }

    if (normalized.includes('sang tên') || normalized.includes('đăng ký xe') || normalized.includes('đăng ky xe')) {
        return {
            ...baseMessage,
            content:
                'Thủ tục sang tên xe bao gồm: (1) Hợp đồng mua bán, tặng cho được công chứng; (2) Giấy chứng nhận đăng ký xe và biển số cũ; (3) Giấy tờ tùy thân của bên mua. Trong vòng 30 ngày kể từ khi ký hợp đồng, bạn cần đến cơ quan đăng ký xe để nộp hồ sơ và đóng lệ phí trước bạ. Việc không sang tên có thể bị phạt 2.000.000 đến 4.000.000 đồng với xe máy và 4.000.000 đến 8.000.000 đồng với ô tô.',
            citations: [
                { id: 'cit-transfer', label: 'Điều 30 Nghị định 100/2019/NĐ-CP' },
                { id: 'cit-transfer-guideline', label: 'Thông tư 58/2020/TT-BCA', href: 'https://thuvienphapluat.vn/van-ban/Giao-thong-Van-tai/Thong-tu-58-2020-TT-BCA-dang-ky-cap-bien-so-phuong-tien-giao-thong-451990.aspx' },
            ],
        };
    }

    return {
        ...baseMessage,
        content:
            'Tôi đã ghi nhận câu hỏi của bạn. Vui lòng cung cấp thêm bối cảnh: loại phương tiện, địa điểm (nội thành hay ngoài tỉnh), tình trạng giấy tờ hiện có và yêu cầu cụ thể bạn cần giải đáp. Hệ thống có thể trích dẫn văn bản pháp luật liên quan và gợi ý các bước làm việc với cơ quan chức năng.',
        citations: [
            { id: 'cit-default', label: 'Luật Giao thông đường bộ 2008' },
        ],
    };
}