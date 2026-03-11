import AIAssistantView from "@/components/features/AIAssistantView";

// Legacy /chatbot route — renders the AI assistant within the dashboard layout
export default function ChatbotLegacyPage() {
  return <AIAssistantView isPublic={false} />;
}
