import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { clerkEnabled } from "@/lib/auth-config";

export default function Page() {
  if (!clerkEnabled) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 20 }}>
        <div className="glass panel">
          <h2>Clerk not configured</h2>
          <p className="muted">Set Clerk keys in .env.local to enable sign-up.</p>
          <Link className="primary-btn" href="/">Back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <SignUp forceRedirectUrl="/dashboard" />
    </div>
  );
}
