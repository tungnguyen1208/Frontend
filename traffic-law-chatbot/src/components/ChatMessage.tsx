import type { ChatMessage } from '../types';

interface ChatMessageProps {
  message: ChatMessage;
}

export function ChatMessageBubble({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const formattedTime = formatTime(message.createdAt);

  return (
    <article className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-xs font-semibold text-blue-100">
          AI
        </div>
      )}

      <div
        className={`max-w-[70ch] rounded-3xl border px-5 py-4 text-sm leading-relaxed shadow-lg ${
          isUser
            ? 'border-blue-400/20 bg-blue-500/15 text-slate-100 backdrop-blur'
            : 'border-white/10 bg-white/5 text-slate-100 backdrop-blur'
        }`}
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-300/80">
          <span>{isUser ? 'Bạn' : 'Trợ lý'}</span>
          {formattedTime && <time dateTime={message.createdAt}>{formattedTime}</time>}
        </div>

        <p className="mt-3 whitespace-pre-wrap text-sm text-slate-100">{message.content}</p>

        {message.citations?.length ? (
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {message.citations.map((citation) =>
              citation.href ? (
                <a
                  key={citation.id}
                  href={citation.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-blue-300/40 bg-blue-500/10 px-3 py-1 text-blue-100 transition hover:border-blue-300/60 hover:bg-blue-500/20"
                >
                  {citation.label}
                </a>
              ) : (
                <span
                  key={citation.id}
                  className="rounded-full border border-blue-300/40 bg-blue-500/10 px-3 py-1 text-blue-100"
                >
                  {citation.label}
                </span>
              ),
            )}
          </div>
        ) : null}
      </div>

      {isUser && (
        <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-blue-500/80 to-sky-400/80 text-xs font-medium text-white">
          Bạn
        </div>
      )}
    </article>
  );
}

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
