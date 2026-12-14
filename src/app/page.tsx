import Footer from "@/_components/layout/footer";
import MobileNavbar from "@/_components/layout/navbar/mobile-navbar";
import Navbar from "@/_components/layout/navbar/navbar";
import { Profile } from "@/_components/layout/profile";
import About from "@/_components/ui/about";

export default function Home() {
  return (
    <section
      id="main-page"
      className="relative flex h-dvh w-full flex-col overflow-hidden transition-colors duration-300"
    >
      <MobileNavbar />
      <Navbar />
      <main className="relative z-20 flex min-h-0 flex-1 flex-col pt-10">
        <Profile />
        <About />
        <Footer />
      </main>
    </section>
  );
}
