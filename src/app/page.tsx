'use client';

import { ChatInterface } from '@/components/ChatInterface';
import { useChat } from '@/hooks/useChat';
import { exportChatToPDF } from '@/utils/pdfExport';

export default function Home() {
  const { messages, isLoading, sendMessage, clearMessages } = useChat();

  const handleExportPDF = () => {
    exportChatToPDF(messages);
  };

  return (
    <main className="h-screen">
      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        onSendMessage={sendMessage}
        onExportPDF={handleExportPDF}
        onClearChat={clearMessages}
      />
    </main>
  );
}
