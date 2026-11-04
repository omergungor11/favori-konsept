import { Atmosphere } from "../components/Atmosphere";
import { ExperienceRuntime } from "../components/ExperienceRuntime";
import { ExperienceSections } from "../components/sections/ExperienceSections";
import { StudyPreferences } from "../components/StudyPreferences";

export default function Home() {
  return (
    <>
      <Atmosphere />
      <ExperienceSections />
      <StudyPreferences />
      <ExperienceRuntime />
    </>
  );
}
