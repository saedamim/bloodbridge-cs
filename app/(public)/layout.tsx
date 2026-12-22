import { ChatWidget } from "@/components/chat/chat-widget";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getSession } from "@/lib/session";
import { MotionProvider } from "@/components/shared/motion-provider";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return (
    <MotionProvider>
      <Navbar user={session ? { name: session.user.name, image: session.user.image } : null} />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatWidget />
    </MotionProvider>
  );
}
