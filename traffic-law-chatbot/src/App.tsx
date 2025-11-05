import { useState } from 'react';
import { Header } from './components/Header';
import { PromptSuggestions } from './components/PromptSuggestions';
import { ChatTimeline } from './components/ChatTimeline';
import { ChatComposer } from './components/ChatComposer';
import { KnowledgePanel } from './components/KnowledgePanel';
import { useChat } from './hooks/useChat';

function App() {
  const { messages, sendMessage, isStreaming } = useChat();
  const [draft, setDraft] = useState('');

  const handleSuggestion = (value: string) => {
    setDraft(value);
  };

  const handleSend = (value?: string) => {
    const payload = (value ?? draft).trim();
    if (!payload) {
      return;
    }

    sendMessage(payload);
    setDraft('');
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="h-full w-full rounded-4xl bg-mesh-gradient opacity-90" />
        </div>

        <Header />

        <div className="grid flex-1 gap-6 lg:grid-cols-[minmax(0,1.65fr),minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            <PromptSuggestions onSelect={handleSuggestion} disabled={isStreaming} />

            <div className="flex min-h-[480px] flex-1 flex-col overflow-hidden rounded-4xl border border-white/10 bg-slate-950/65 shadow-panel backdrop-blur-xl">
              <ChatTimeline messages={messages} isStreaming={isStreaming} />
              <ChatComposer
                value={draft}
                onChange={setDraft}
                onSend={handleSend}
                disabled={isStreaming}
              />
            </div>
          </div>

          <KnowledgePanel onUseSuggestion={handleSuggestion} />
        </div>
      </div>
    </div>
  );
}

export default App;