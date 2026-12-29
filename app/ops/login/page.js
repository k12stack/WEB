import { TROUBLE } from "@/lib/ops/words";

export const dynamic = "force-dynamic";
export const metadata = { title: "Owner sign-in" };

const MESSAGES = {
  denied: "That Google account can't open this console.",
  failed: "Sign-in didn't finish. Try again.",
  unavailable: TROUBLE,
};

export default function OpsLogin({ searchParams }) {
  const msg = MESSAGES[searchParams?.e];
  return (
    <div className="ops-login">
      <div className="ops-card ops-login-card">
        <h1>K12 Stack operations</h1>
        <p>Owner only. Sign in with the K12 Stack Google account.</p>
        {msg ? <p className="ops-error" role="alert">{msg}</p> : null}
        <a href="/api/ops/login" className="ops-btn ops-btn-primary" style={{ textAlign: "center", marginTop: 8 }}>Sign in with Google</a>
      </div>
    </div>
  );
}
