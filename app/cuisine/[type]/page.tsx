import { Header } from "@/components/layout/header";
import { ChatBot } from "@/components/features/chatbot/chat-bot";
import CuisineClientPage from "./cuisine-client";

export default async function CuisinePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params; // ✅ استنى params هنا
  const cuisineType = type;

  if (!cuisineType) {
    return <div>No cuisine type provided</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <CuisineClientPage cuisineType={cuisineType} />
      </main>
      <ChatBot />
    </div>
  );
}

// ✅ generateStaticParams عشان يدعم build مع output: export
export async function generateStaticParams() {
  const cuisineTypes = ["italian", "french", "japanese", "egyptian"];
  return cuisineTypes.map((type) => ({ type }));
}