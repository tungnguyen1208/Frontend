export function Header() {
  return (
    <header>
      <div className="rounded-4xl border border-white/10 bg-slate-950/60 p-8 shadow-panel backdrop-blur-xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-blue-200">Traffic law copilot</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Trợ lý AI luật giao thông</h1>
            <p className="max-w-2xl text-sm text-slate-300">
              Tra cứu quy định xử phạt, chuẩn bị giấy tờ và luyện tập đối thoại với lực lượng chức năng trước khi bạn bước ra đường.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              className="flex items-center justify-center rounded-full border border-blue-300/40 bg-blue-500/20 px-5 py-2 text-sm font-medium text-blue-100 transition hover:border-blue-300/60 hover:bg-blue-500/30"
              href="#"
            >
              Tài liệu cập nhật 2024
            </a>
            <a
              className="flex items-center justify-center rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-white/40"
              href="#"
            >
              Yêu cầu tích hợp API
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-3 text-xs text-slate-300 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            <span>Luồng mô phỏng theo Nghị định 100/2019 và 123/2021</span>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
            <span>Độ chính xác ưu tiên, có trích dẫn nguồn tham khảo</span>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span>Đề xuất hành động tiếp theo theo tình huống cụ thể</span>
          </div>
        </div>
      </div>
    </header>
  );
}
