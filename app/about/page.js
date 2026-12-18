// app/about/page.jsx
import AboutHero from "@/components/sections/AboutHero";
import AboutIntro from "@/components/sections/AboutIntro";
import AboutStats from "@/components/sections/AboutStats";
import AboutValues from "@/components/sections/AboutValues";
import AboutTeam from "@/components/sections/AboutTeam";
import AboutCTA from "@/components/sections/AboutCTA";

export default function Page() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      {/* <AboutStats /> */}
      <AboutValues />
      <AboutTeam />
      <AboutCTA />
    </>
  );
}