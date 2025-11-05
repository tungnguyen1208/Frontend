import { ChangeEvent, FormEvent } from 'react';

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (value?: string) => void;
  disabled?: boolean;
}

export function ChatComposer({ value, onChange, onSend, disabled }: ChatComposerProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSend();
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-white/5 bg-slate-950/70 p-4 backdrop-blur"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="relative flex-1">
          <textarea
            value={value}
            onChange={handleChange}
            placeholder="Mô tả tình huống của bạn hoặc câu hỏi cần giải đáp..."
            rows={3}
            maxLength={500}
            className="min-h-[96px] w-full resize-none rounded-3xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-400/40 focus:ring-2 focus:ring-blue-400/40 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={disabled}
          />
          <p className="pointer-events-none absolute bottom-3 right-4 text-[11px] uppercase tracking-wide text-slate-500">
            {value.length}/500
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="hidden rounded-3xl border border-white/15 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:text-white sm:inline-flex"
            onClick={() => onChange('')}
            disabled={disabled || value.length === 0}
          >
            Xóa nội dung
          </button>
          <button
            type="submit"
            className="flex items-center justify-center rounded-3xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:bg-blue-500/60"
            disabled={disabled || value.trim().length === 0}
          >
            Gửi yêu cầu →
          </button>
        </div>
      </div>
    </form>
  );
}
