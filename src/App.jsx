import ThemeToggle from "./components/ThemeToggle";
import SiteMenu from "./components/SiteMenu";
import Hero from "./components/Hero";
import WhyIBuild from "./components/WhyIBuild";
import Projects from "./components/Projects";
import Tools from "./components/Tools";
import AcrossMyRepos from "./components/AcrossMyRepos";
import TabsINeverClose from "./components/TabsINeverClose";
import GetInTouch from "./components/GetInTouch";

export default function App() {
  return (
    <div className="frame">
      <div className="page">
        <div className="top-bar">
          <ThemeToggle />
          <SiteMenu />
        </div>
        <Hero />
        <main>
          <WhyIBuild />
          <Projects />
          <Tools />
          <AcrossMyRepos />
          <TabsINeverClose />
          <GetInTouch />
        </main>
      </div>
    </div>
  );
}