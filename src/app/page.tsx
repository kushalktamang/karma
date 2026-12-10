import FrontPage from "@/_components/layout/front-page";
import MobileNavbar from "@/_components/layout/navbar/mobile-navbar";
import Navbar from "@/_components/layout/navbar/navbar";

export default function Home() {
  return (
    <section
      id="main-page"
      className="relative h-dvh w-full overflow-hidden bg-background transition-colors duration-300"
    >
      <MobileNavbar />
      <Navbar />
      <main className="relative z-20 flex h-full flex-col">
        <FrontPage />
      </main>
    </section>
  );
}
