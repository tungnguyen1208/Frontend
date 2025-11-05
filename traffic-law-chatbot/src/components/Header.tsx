export function Header() {
  return (
    <header className="px-6 pt-8">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-glass">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-blue-200">Trợ lý luật giao thông</p>
            <h1 className="mt-2 text-3xl font-semibold md:text-4xl">AI Traffic Law Copilot</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-200/70 md:text-base">
              Hỏi đáp về luật giao thông đường bộ Việt Nam, nhận gợi ý xử lý tình huống và tra cứu mức phạt chỉ trong vài giây.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-full border border-blue-300/50 bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-100 transition hover:bg-blue-500/40">
              Tài liệu nhanh
            </button>
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition hover:border-white/40">
              Liên hệ hỗ trợ
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
