
import Header from "../components/Header";
import Footer from "../components/Footer";

import IntroSection from "./components/IntroSection";
import AuthSection from "./components/AuthSection";

import "./auth.scss";

export default function AuthPage() {
  return (
    <>
      <Header />

      <main className="auth-page">
        <div className="auth-page__intro">
          <IntroSection />
        </div>

        <div className="auth-page__form">
          <AuthSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
