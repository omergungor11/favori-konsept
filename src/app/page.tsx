import { Atmosphere } from "../components/Atmosphere";
import { ExperienceRuntime } from "../components/ExperienceRuntime";
import { ExperienceSections } from "../components/sections/ExperienceSections";

export default function Home() {
  return (
    <>
      <Atmosphere />
      <ExperienceSections />
      <ExperienceRuntime />
    </>
  );
}
