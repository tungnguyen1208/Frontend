import type { ChatSuggestion } from '../types';

interface PromptSuggestionsProps {
  onSelect: (value: string) => void;
  disabled?: boolean;
}

const suggestionEntries: ChatSuggestion[] = [
  {
    id: 'helmet-penalty',
    title: 'Không đội mũ bảo hiểm',
    description: 'Mức phạt và tình tiết tăng nặng khi chở người, trẻ nhỏ.',
    prompt: 'Tư vấn giúp tôi mức phạt khi điều khiển xe máy không đội mũ bảo hiểm và các tình huống bị phạt tăng nặng.',
  },
  {
    id: 'alcohol-limit',
    title: 'Kiểm tra nồng độ cồn',
    description: 'Quy định 2024 theo Nghị định 123/2021/NĐ-CP.',
    prompt: 'Cho tôi biết mức phạt áp dụng khi nồng độ cồn vượt quá 0.4 miligam/lít khí thở đối với người lái ô tô.',
  },
  {
    id: 'red-light',
    title: 'Vượt đèn đỏ',
    description: 'Mức phạt, tước bằng và biện pháp khắc phục.',
    prompt: 'Tôi cần biết mức phạt và khả năng bị tước giấy phép khi điều khiển xe vượt đèn đỏ ở khu vực nội thành.',
  },
  {
    id: 'paperwork',
    title: 'Thiếu giấy tờ',
    description: 'Chuẩn bị hồ sơ khi bị yêu cầu kiểm tra.',
    prompt: 'Danh sách giấy tờ cần mang theo khi điều khiển ô tô và cách xử lý nếu quên đăng ký xe.',
  },
];

export function PromptSuggestions({ onSelect, disabled }: PromptSuggestionsProps) {
  return (
    <section className="rounded-4xl border border-white/10 bg-slate-950/40 p-6 shadow-panel backdrop-blur-xl">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-200">Gợi ý nhanh</p>
          <h2 className="text-lg font-semibold text-white">Bắt đầu với một câu hỏi mẫu</h2>
        </div>
        <p className="text-xs text-slate-400">
          Chọn câu hỏi để hệ thống điền vào khung soạn thảo.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {suggestionEntries.map((item) => (
          <button
            key={item.id}
            type="button"
            className="group flex flex-col items-start gap-2 rounded-3xl border border-white/10 bg-slate-900/50 p-4 text-left transition hover:border-blue-400/50 hover:bg-slate-900/70 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => onSelect(item.prompt)}
            disabled={disabled}
          >
            <span className="text-sm font-semibold text-slate-100">{item.title}</span>
            <span className="text-xs text-slate-400">{item.description}</span>
            <span className="text-xs font-medium text-blue-200 opacity-0 transition group-hover:opacity-100">
              Điền vào khung chat →
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
