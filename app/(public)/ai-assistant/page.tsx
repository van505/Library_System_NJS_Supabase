import type { Metadata } from "next";
import AIAssistantView from "@/components/features/AIAssistantView";

export const metadata: Metadata = {
  title: "AI Book Finder – LibraryMS",
  description: "Ask the AI assistant to find any book by title, author, genre, or shelf location.",
};

export default function PublicAIAssistantPage() {
  return <AIAssistantView isPublic={true} />;
}
