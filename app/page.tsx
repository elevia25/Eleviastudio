import { pageMeta } from "../components/studio/data";
import { HomeEntrance } from "../components/home/HomeEntrance";
import { Approach } from "../components/home/sections/Approach";
import { Contact } from "../components/home/sections/Contact";
import { Founders } from "../components/home/sections/Founders";
import { Hero } from "../components/home/sections/Hero";
import { Intro } from "../components/home/sections/Intro";
import { Services } from "../components/home/sections/Services";
import { Work } from "../components/home/sections/Work";

export const metadata = pageMeta(
  "Elevia Studio | Creative Branding & Marketing Agency",
  "Elevia Studio brings branding, marketing strategy and creative content together to help businesses build a distinctive presence and connect with the right audience.",
  "/",
);

export default function Home() {
  return (
    <HomeEntrance>
      <Hero />
      <Intro />
      <Work />
      <Services />
      <Approach />
      <Founders />
      <Contact />
    </HomeEntrance>
  );
}
