import Navbar from "../components/Navbar";
import WhatsAppButton from "../components/WhatsAppButton";
import CatalogStatus from "../components/CatalogStatus";
import Hero from "../sections/Hero";
import Collection from "../sections/Collection";
import Categories from "../sections/Categories";
import LooksOfWeek from "../sections/LooksOfWeek";
import MostLoved from "../sections/MostLoved";
import BuildYourLook from "../sections/BuildYourLook";
import Feedback from "../sections/Feedback";
import InstagramGrid from "../sections/InstagramGrid";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <CatalogStatus />
      <Navbar />
      <main>
        <Hero />
        <Collection />
        <Categories />
        <LooksOfWeek />
        <MostLoved />
        <BuildYourLook />
        <Feedback />
        <InstagramGrid />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
