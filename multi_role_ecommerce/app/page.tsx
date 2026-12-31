import { Suspense } from "react";
import { auth0 } from "@/lib/auth0";

async function AuthStatus() {
  const session = await auth0.getSession();

  if (!session) {
    return (
      <a href="/auth/login" className="underline">
        Login With Github/Gmail
      </a>
    );
  }

  return (
    <div>
      <p>
        Xin chào: {session.user.name} ({session.user.email})
      </p>
      <p>Auth0 ID (sub): {session.user.sub}</p>
      <a href="/auth/logout" className="underline">
        Logout
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="p-8 space-y-4">
      <Suspense fallback={<p>Checking Login Session...</p>}>
        <AuthStatus />
      </Suspense>
    </main>
  );
}
