
import "./App.css";
import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation();

  return (
    <main className="welcome-page">
      <div className="welcome-overlay">

        <header className="welcome-header">
          <div className="horse-logo">♞</div>
          <h1>HorseCare</h1>
          <p>Gérez · Explorez · Connectez-vous</p>
        </header>

        <section className="welcome-content">
          <h2>
            Votre univers équestre,
            <br />
            en un seul endroit
          </h2>

          <p>
            Gestion, marketplace, réservations
            <br />
            et bien plus encore...
          </p>

          <button className="start-button">
            Commencer <span>→</span>
          </button>

          <button className="login-button">
            {t("login")}
          </button>
        </section>

        <div className="golden-wave"></div>

      </div>
    </main>
  );
}

export default App;
