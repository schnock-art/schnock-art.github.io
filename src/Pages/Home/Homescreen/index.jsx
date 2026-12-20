import data from "../../../data/sections.json";
import HeroSection from "../HeroSection";
import MySkills from "../MySkills";
import MyWorkExperience from "../MyWorkExperience";
import MyEducation from "../MyEducation";
import MyLanguages from "../MyLanguages";
import MyPortfolio from "../MyPortfolio";

const components = { HeroSection, MySkills, MyWorkExperience, MyEducation, MyLanguages, MyPortfolio };

export default function Home() {
  return (
    <main>
      {data.sections.map(({ id, section }) => {
        const Section = components[section];
        return <Section key={id} />;
      })}
    </main>
  );
}
