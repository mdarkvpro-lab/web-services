import { login } from "../actions";

const MSG: Record<string, string> = { bad: "Mot de passe incorrect.", wait: "Trop d'essais. Attendez 15 minutes." };

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (
    <main className="formpage">
      <h1>Connexion</h1>
      {e && MSG[e] && <p className="err" role="alert">{MSG[e]}</p>}
      <form action={login}>
        <label>Mot de passe<input type="password" name="password" required autoComplete="current-password" autoFocus /></label>
        <div><button className="btn blue" type="submit">Entrer</button></div>
      </form>
    </main>
  );
}
