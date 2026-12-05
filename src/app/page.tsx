
import Header from "./components/Header";
import Hero from "./components/Hero";
import Subjects from "./components/Subjects";
import FeaturedExperiments from "./components/FeaturedExperiments";
import Footer from "./components/Footer"

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="homepage">
        {/* Hero Section */}
        <Hero />
        <Subjects />
        <FeaturedExperiments />
        <Footer />
      </main>
    </>
  );
}
