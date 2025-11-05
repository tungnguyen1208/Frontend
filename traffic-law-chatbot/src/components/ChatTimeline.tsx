import type { ChatMessage } from '../types';
import { ChatMessageBubble } from './ChatMessage';

interface ChatTimelineProps {
  messages: ChatMessage[];
  isStreaming: boolean;
}

export function ChatTimeline({ messages, isStreaming }: ChatTimelineProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-6 pb-28 pt-6 space-y-5">
        {messages.map((message) => (
          <ChatMessageBubble key={message.id} message={message} />
        ))}

        {isStreaming && <AssistantTypingIndicator />}
      </div>
    </div>
  );
}

function AssistantTypingIndicator() {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-300">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-xs font-semibold text-blue-100">
        AI
      </div>
      <div className="flex gap-1">
        <span className="h-2 w-2 animate-blink rounded-full bg-blue-300" />
        <span className="h-2 w-2 animate-blink rounded-full bg-blue-300 [animation-delay:0.2s]" />
        <span className="h-2 w-2 animate-blink rounded-full bg-blue-300 [animation-delay:0.4s]" />
      </div>
      <span className="text-xs text-slate-400">Đang tổng hợp câu trả lời…</span>
    </div>
  );
}
