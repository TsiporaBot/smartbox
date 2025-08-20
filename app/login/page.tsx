"use client";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  // Simule un login réussi et redirige vers /dashboard
  const loginWithGoogle = () => {
    // ici on branchera le vrai OAuth Google plus tard
    alert("Connexion (démo) réussie ✅");
    router.push("/dashboard");
  };

  return (
    <section style={{ maxWidth: 420, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Connexion</h1>
      <p style={{ color: "#555", marginBottom: 16 }}>
        Clique pour tester la démo. Le vrai login Google sera branché ensuite.
      </p>

      <button
        onClick={loginWithGoogle}
        style={{
          width: "100%",
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: "12px 16px",
          background: "white",
          cursor: "pointer",
        }}
      >
        Se connecter avec Google
      </button>

      <p style={{ marginTop: 12, fontSize: 12, color: "#777" }}>
        (Démo) Tu seras redirigé vers le dashboard après le clic.
      </p>
    </section>
  );
}
