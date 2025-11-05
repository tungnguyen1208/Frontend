import type { ChatMessage } from '../types';

export function Message({ message }: { message: ChatMessage }) {
    const isUser = message.role === 'user';

    return (
        <article
            className={`group flex items-start gap-3 rounded-2xl border border-transparent px-4 py-3 transition ${
                isUser ? 'justify-end' : 'justify-start'
            }`}
        >
            {!isUser && (
                <div className="mt-1 h-9 w-9 flex-none rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 shadow-lg" />
            )}
            <div
                className={`max-w-[70ch] rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-lg shadow-black/10 ${
                    isUser
                        ? 'bg-blue-500/30 text-slate-50 backdrop-blur'
                        : 'bg-white/5 text-slate-200 backdrop-blur'
                }`}
            >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.references && (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-blue-200/70">
                        {message.references.map((ref) => (
                            <span
                                key={ref.id}
                                className="rounded-full border border-blue-200/20 bg-blue-500/10 px-3 py-1"
                            >
                                {ref.title}
                            </span>
                        ))}
                    </div>
                )}
            </div>
            {isUser && (
                <div className="mt-1 h-9 w-9 flex-none rounded-full bg-gradient-to-br from-rose-400 to-orange-500 shadow-lg" />
            )}
        </article>
    );
}