import "./App.css";
import BackgroundVideo from "./BackgroundVideo";
import _0Portfolio from "./components/_0Portfolio";
import _1Navbar from "./components/_1Navbar";
import _2Home from "./components/_2Home";
import _3AboutMe from "./components/_3AboutMe";
import _4Skills from "./components/_4Skills";
import _5Projects from "./components/_5Projects";
import _6Contact from "./components/_6Contact";

function App() {
  return (
    <div>
      <BackgroundVideo />
      <div className="header">
        <_0Portfolio />
        <_1Navbar />
      </div>
      <_2Home />
      <_3AboutMe />
      <_4Skills />
      <_5Projects />
      <_6Contact />
    </div>
  );
}

export default App;
