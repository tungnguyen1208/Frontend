interface KnowledgePanelProps {
  onUseSuggestion?: (value: string) => void;
}

const quickGuides = [
  {
    id: 'common-errors',
    title: 'Lỗi phổ biến',
    description: 'Cập nhật mức phạt mới nhất cho xe máy và ô tô.',
    prompt: 'Liệt kê giúp tôi 5 lỗi giao thông phổ biến nhất đối với người điều khiển xe máy kèm mức phạt tương ứng.',
  },
  {
    id: 'vehicle-checklist',
    title: 'Chuẩn bị giấy tờ',
    description: 'Danh mục hồ sơ nên mang theo khi tham gia giao thông.',
    prompt: 'Tạo checklist giấy tờ và hạng mục cần kiểm tra trước khi điều khiển ô tô đường dài.',
  },
  {
    id: 'accident-flow',
    title: 'Xử lý va chạm',
    description: 'Các bước cần thực hiện khi xảy ra tai nạn nhẹ.',
    prompt: 'Hướng dẫn từng bước xử lý khi xảy ra va chạm giao thông nhẹ, cần trao đổi thông tin gì với bên liên quan?',
  },
];

const lawReferences = [
  {
    id: 'ref-100',
    label: 'Nghị định 100/2019/NĐ-CP',
    href: 'https://thuvienphapluat.vn/van-ban/Vi-pham-hanh-chinh/Nghi-dinh-100-2019-ND-CP-xu-phat-vi-pham-hanh-chinh-trong-linh-vuc-giao-thong-duong-bo-duong-sat-432001.aspx',
  },
  {
    id: 'ref-123',
    label: 'Nghị định 123/2021/NĐ-CP',
    href: 'https://thuvienphapluat.vn/van-ban/Ke-toan-Kiem-toan/Nghi-dinh-123-2020-ND-CP-ve-hoa-don-chung-tu-ky-so-458675.aspx',
  },
  {
    id: 'ref-41',
    label: 'QCVN 41:2019/BGTVT (Biển báo)',
    href: 'https://thuvienphapluat.vn/van-ban/Giao-thong-Van-tai/Thong-tu-54-2019-TT-BGTVT-quy-chuan-ky-thuat-quoc-gia-ve-bao-hieu-duong-bo-418985.aspx',
  },
];

const statusHighlights = [
  {
    id: 'advisory',
    title: 'Tư vấn mô phỏng',
    detail: 'Kết quả nhằm tham khảo, cần đối chiếu văn bản pháp luật khi lập biên bản chính thức.',
  },
  {
    id: 'api',
    title: 'Chuẩn bị API backend',
    detail: 'Sẵn sàng kết nối REST hoặc GraphQL, trả về câu trả lời cùng metadata trích dẫn.',
  },
  {
    id: 'update-cycle',
    title: 'Chu kỳ cập nhật tài liệu',
    detail: 'Đồng bộ văn bản pháp luật theo quý hoặc khi có nghị định mới.',
  },
];

export function KnowledgePanel({ onUseSuggestion }: KnowledgePanelProps) {
  return (
    <aside className="flex flex-col gap-6">
      <section className="rounded-4xl border border-white/10 bg-slate-950/50 p-6 shadow-panel backdrop-blur-xl">
        <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">Hướng dẫn</h2>
        <p className="mt-3 text-sm text-slate-300">
          Bộ quy trình gợi ý giúp bạn tra cứu nhanh và đưa ra quyết định chính xác trong các tình huống thường gặp.
        </p>
        <ul className="mt-5 space-y-4 text-sm text-slate-200">
          {statusHighlights.map((item) => (
            <li key={item.id} className="flex items-start gap-3 rounded-3xl border border-white/10 bg-slate-900/50 p-4">
              <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-blue-400" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                <p className="text-xs text-slate-400">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-4xl border border-white/10 bg-slate-950/40 p-6 shadow-panel backdrop-blur-xl">
        <h3 className="text-sm font-semibold text-slate-100">Nguồn tham chiếu chính</h3>
        <p className="mt-2 text-xs text-slate-400">
          Xem toàn văn văn bản pháp luật để kiểm chứng thông tin từ trợ lý AI.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {lawReferences.map((ref) => (
            <a
              key={ref.id}
              href={ref.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-100 transition hover:border-blue-400/50 hover:text-blue-100"
            >
              {ref.label}
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-4xl border border-white/10 bg-slate-950/40 p-6 shadow-panel backdrop-blur-xl">
        <h3 className="text-sm font-semibold text-slate-100">Kịch bản đề xuất</h3>
        <p className="mt-2 text-xs text-slate-400">
          Điền nhanh vào khung chat để mô phỏng và luyện tập cách xử lý.
        </p>
        <div className="mt-4 grid gap-3">
          {quickGuides.map((guide) => (
            <button
              key={guide.id}
              type="button"
              className="flex flex-col items-start gap-1 rounded-3xl border border-white/10 bg-slate-900/50 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-blue-400/50 hover:bg-slate-900/70"
              onClick={() => onUseSuggestion?.(guide.prompt)}
            >
              <span className="font-semibold text-slate-100">{guide.title}</span>
              <span className="text-xs text-slate-400">{guide.description}</span>
              <span className="text-[11px] font-semibold text-blue-200">Điền vào soạn thảo</span>
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}
