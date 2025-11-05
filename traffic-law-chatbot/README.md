# AI Traffic Law Copilot

> Giao diện chatbot AI tư vấn luật giao thông Việt Nam. Dự án được xây dựng với React, Vite và Tailwind CSS.

## 🔧 Công nghệ

- React 18 + TypeScript
- Vite 4 cho môi trường phát triển nhanh
- Tailwind CSS 3 với theme tùy biến cho giao diện dạng kính mờ
- Kiến trúc component hóa: Header, prompt gợi ý, timeline hội thoại, composer nhập liệu, knowledge panel

## 🚀 Bắt đầu

```bash
npm install
npm run dev
# Truy cập http://localhost:5173
```

## 📁 Cấu trúc chính

```
src/
├── App.tsx                # Bố cục chính của chatbot
├── main.tsx               # Điểm vào ứng dụng
├── components/            # Các khối UI tách nhỏ
│   ├── Header.tsx
│   ├── PromptSuggestions.tsx
│   ├── ChatTimeline.tsx
│   ├── ChatMessage.tsx
│   ├── ChatComposer.tsx
│   └── KnowledgePanel.tsx
├── hooks/useChat.ts       # Logic mô phỏng hội thoại và trả lời
├── services/api.ts        # Stub tích hợp API backend trong tương lai
├── styles/index.css       # Nền gradient và hiệu ứng toàn cục
└── types/index.ts         # Định nghĩa type cho tin nhắn, trích dẫn, gợi ý
```

## ✨ Tính năng giao diện

- Gợi ý câu hỏi và kịch bản xử lý tình huống chỉ bằng một lần nhấp.
- Khung chat dạng thẻ kính mờ, có timestamp và danh sách trích dẫn văn bản pháp luật.
- Knowledge panel hiển thị nguồn tham chiếu, checklist giấy tờ, trạng thái tích hợp.
- Ngăn soạn thảo có bộ đếm ký tự, nút xóa nhanh và layout responsive.

## 🔌 Tích hợp backend

- File `src/services/api.ts` chứa hàm `requestChatCompletion` để gọi REST API.
- Hook `useChat` hiện mô phỏng phản hồi mẫu; thay thế logic trong `buildAssistantReply` để kết nối backend thật.

## 📝 Ghi chú

- Nội dung trả lời chỉ mang tính minh họa, cần đối chiếu văn bản pháp luật hiện hành khi sử dụng thực tế.
- Khi triển khai sản phẩm, hãy bổ sung cơ chế xác thực và ghi log cho các phiên tư vấn.