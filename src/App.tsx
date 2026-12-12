import Footer from "./components/footer";
import Navbar from "./components/navbar";
import Experience from "./components/sections/experience";
import Intro from "./components/sections/intro";
import Projects from "./components/sections/projects";
import SideLinks from "./components/side-links";
import { ThemeProvider } from "./components/theme-provider";

export default function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <Navbar />
            <div id="content">
                <SideLinks />
                <main className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-[136px]">
                    <Intro />
                    <Experience />
                    <Projects />
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
}
