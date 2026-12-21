import SiteHeader from "./components/SiteHeader";
import Intro from "./components/Intro";
import WorkGallery from "./components/WorkGallery";
import Experience from "./components/Experience";
import About from "./components/About";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Intro />
        <WorkGallery />
        <Experience />
        <About />
      </main>
      <SiteFooter />
    </>
  );
}