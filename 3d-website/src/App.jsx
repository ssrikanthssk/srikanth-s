import { useState } from "react";
import NameScreen from "./components/NameScreen";
import Home from "./components/Home";

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  if (!introFinished) {
    return (
      <NameScreen
        onFinished={() => setIntroFinished(true)}
      />
    );
  }

  return <Home />;
}

export default App;