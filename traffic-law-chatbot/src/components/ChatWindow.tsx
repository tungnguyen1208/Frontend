import { Message } from './Message';
import { MessageInput } from './MessageInput';
import { useChat } from '../hooks/useChat';

export function ChatWindow() {
    const { messages, sendMessage, isThinking } = useChat();

    return (
        <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <p className="text-xs uppercase tracking-wide text-slate-200/70">
                        Model tư vấn ưu tiên độ chính xác
                    </p>
                </div>
                <div className="flex gap-2 text-xs text-slate-300/60">
                    <span className="rounded-full border border-white/10 px-3 py-1">Bộ luật GTĐB 2008</span>
                    <span className="rounded-full border border-white/10 px-3 py-1">Nghị định 123/2021</span>
                    <span className="rounded-full border border-white/10 px-3 py-1">Quy chuẩn QCVN 41</span>
                </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-glass backdrop-blur-xl">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-500/20 to-transparent" />
                <div className="flex h-full flex-col overflow-hidden">
                    <div className="flex-1 overflow-y-auto px-6 pb-24 pt-8 space-y-6">
                        {messages.map((msg) => (
                            <Message key={msg.id} message={msg} />
                        ))}
                        {isThinking && (
                            <div className="flex gap-3 text-sm text-slate-200/70">
                                <div className="mt-1 h-5 w-5 flex-none animate-pulse rounded-full bg-blue-400/60" />
                                <div className="flex gap-1">
                                    <span className="animate-bounce">.</span>
                                    <span className="animate-bounce delay-150">.</span>
                                    <span className="animate-bounce delay-300">.</span>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-24 h-32 bg-gradient-to-t from-slate-950/80 to-transparent" />
                    <MessageInput onSend={sendMessage} disabled={isThinking} />
                </div>
            </div>
        </section>
    );
}