import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { MainNav } from "./components/main-nav";
import { UserNav } from "./components/user-nav";
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let session = null;
  let isDbOffline = false;

  try {
    session = await auth();
  } catch (error) {
    console.error("Database connection failed during auth check:", error);
    isDbOffline = true;
  }

  // Graceful fallback if database is offline (for demo/local running without Postgres)
  if (isDbOffline) {
    session = {
      user: {
        name: "System Admin (Offline Mode)",
        email: "admin@milladhya.in",
        role: "SUPER_ADMIN",
      },
    } as any;
  }

  // Basic check for admin role
  if (
    !session?.user ||
    (session.user.role !== "SUPER_ADMIN" && session.user.role !== "ADMIN")
  ) {
    redirect("/login");
  }

  return (
    <div className="hidden flex-col md:flex">
      <div className="border-b">
        <div className="flex h-16 items-center px-4">
          <div className="font-bold text-xl mr-4 flex items-center">
            <span className="text-[#c07f4d]">Milladhya</span>
            <span className="text-gray-400 ml-2 font-normal text-sm">
              Dashboard
            </span>
          </div>
          <MainNav className="mx-6" />
          <div className="ml-auto flex items-center space-x-4">
            <UserNav user={session?.user} />
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-4 p-8 pt-6">{children}</div>
    </div>
  );
}
