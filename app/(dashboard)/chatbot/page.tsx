import { redirect } from "next/navigation";

// Legacy /chatbot route — redirects to the current AI assistant page
export default function ChatbotLegacyPage() {
  redirect("/ai-assistant");
}
