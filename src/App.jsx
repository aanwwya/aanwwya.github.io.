import SocialIcons from "./components/SocialIcons";
import Hero from "./components/Hero";
import WhyIBuild from "./components/WhyIBuild";
import Projects from "./components/Projects";
import AimingFor from "./components/AimingFor";
import RabbitHole from "./components/RabbitHole";
import GetInTouch from "./components/GetInTouch";

export default function App() {
  return (
    <div className="frame">
      <div className="page">
        <SocialIcons />
        <Hero />
        <main>
          <WhyIBuild />
          <Projects />
          <AimingFor />
          <RabbitHole />
          <GetInTouch />
        </main>
      </div>
    </div>
  );
}
