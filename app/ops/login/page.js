export const dynamic = "force-dynamic";

const MESSAGES = { 1: "That key didn't match.", wait: "Too many tries. Wait 15 minutes." };

export default function OpsLogin({ searchParams }) {
  const msg = MESSAGES[searchParams?.e];
  return (
    <div className="ops-login">
      <form method="post" action="/api/ops/login" className="ops-card ops-login-card">
        <h1>K12 Stack operations</h1>
        <p>Owner only. Enter the operations key.</p>
        <label htmlFor="ops-key">Operations key</label>
        <input id="ops-key" name="key" type="password" autoComplete="current-password" required autoFocus />
        {msg ? <p className="ops-error" role="alert">{msg}</p> : null}
        <button type="submit" className="ops-btn ops-btn-primary">Open the console</button>
      </form>
    </div>
  );
}
