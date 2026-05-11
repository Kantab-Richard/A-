import { AuthShowcase } from "@/components/AuthShowcase";
import { AuthForm } from "@/components/AuthForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ registered?: string; email?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const initialStatus =
    params.registered === "1" ? "Account created successfully. Please sign in with your new password." : null;

  return (
    <main className="min-h-screen bg-[#282a35]">
      <div className="bg-[linear-gradient(90deg,#43b3ae,#19b56c)] px-4 py-3 text-center text-sm font-semibold text-white">
        For teachers: Discover W3Schools Academy for your classroom - <span className="underline">Learn more here!</span>
      </div>
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-[1440px] items-center gap-8 px-4 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <AuthShowcase mode="login" />
        <div className="flex justify-center lg:justify-end">
          <AuthForm mode="login" initialEmail={params.email ?? ""} initialStatus={initialStatus} />
        </div>
      </div>
    </main>
  );
}
