import { ChangeEvent, FormEvent, useState } from 'react';

interface MessageInputProps {
    onSend: (content: string) => void;
    disabled?: boolean;
}

export function MessageInput({ onSend, disabled }: MessageInputProps) {
    const [value, setValue] = useState('');

        const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = value.trim();
        if (!trimmed) return;
        onSend(trimmed);
        setValue('');
    };

        const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
            setValue(event.target.value);
        };

    return (
        <form
            onSubmit={handleSubmit}
            className="absolute inset-x-6 bottom-6 flex items-end gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-glass backdrop-blur"
        >
            <div className="flex-1">
                        <textarea
                            value={value}
                            onChange={handleChange}
                    placeholder="Ví dụ: mức phạt khi vượt đèn đỏ? | quy trình khi bị CSGT thổi phạt?"
                    rows={2}
                    className="w-full resize-none rounded-xl border border-transparent bg-transparent px-4 py-3 text-sm text-slate-100 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-blue-400/60"
                    disabled={disabled}
                />
            </div>
            <button
                type="submit"
                disabled={disabled}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500 text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:bg-blue-500/60"
            >
                <span className="text-lg">➤</span>
            </button>
        </form>
    );
}