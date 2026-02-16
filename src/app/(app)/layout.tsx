import { requireUser } from "@/lib/auth";
import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userEmail={user.email || ""} />
      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        <div className="container mx-auto p-4 md:p-6 max-w-6xl">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
