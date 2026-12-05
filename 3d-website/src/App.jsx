import { useState } from "react";
import NameScreen from "./components/NameScreen";
import DynamicMorphing from "./components/DynamicMorphing";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [stage, setStage] = useState("name");
  const [overlay, setOverlay] = useState(false);

  return (
    <main className="min-h-dvh w-full">
      {/* INTRO NAME SCREEN */}
      {stage === "name" && (
        <NameScreen onFinished={() => setOverlay(true)} />
      )}

      {/* MAIN WEBSITE */}
      {stage === "home" && (
        <>
          <Header />
          <Home />
          <About />
          <Projects />
          <Skills />
          <Contact />
          <Footer />

        </>
      )}

      {/* INTRO MORPHING TRANSITION */}
      {overlay && (
        <DynamicMorphing
          onFinished={() => {
            setStage("home");
            setOverlay(false);
          }}
        />
      )}
    </main>
  );
}

export default App;