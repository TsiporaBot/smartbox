import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "32px" }}>
      <section style={{ maxWidth: 820 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>
          Smartbox — ton assistant factures & compta
        </h1>
        <p style={{ fontSize: 16, color: "#555", marginBottom: 24 }}>
          Centralise tes factures reçues par email, classe-les automatiquement
          et visualise ton chiffre du mois. Démarre en 2 minutes.
        </p>

        <div style={{ display: "flex", gap: 12 }}>
          <Link
            href="/login"
            style={{
              background: "black",
              color: "white",
              padding: "10px 16px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Se connecter
          </Link>

          <Link
            href="/dashboard"
            style={{
              background: "#f3f4f6",
              color: "#111",
              padding: "10px 16px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Essayer la démo
          </Link>
        </div>
      </section>

      <section style={{ marginTop: 32, display: "grid", gap: 12, maxWidth: 820 }}>
        <Feature title="📥 Connexion email" text="Récupère automatiquement tes factures (PDF/HTML) depuis ta boîte pro." />
        <Feature title="🧾 Reconnaissance" text="Extraction du fournisseur, date, montant, TVA, catégorie…" />
        <Feature title="📊 Tableau de bord" text="Vue du mois, filtres, recherche, export comptable." />
      </section>
    </main>
  );
}

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
      <div style={{ color: "#555" }}>{text}</div>
    </div>
  );
}
