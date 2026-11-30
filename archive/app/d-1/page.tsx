// app/page.tsx

import SmoothScroll from "../../components/ui/SmoothScroll";
import WorkShowcase from "../../components/ui/WorkShowcase";
import Hero from "../../components/ui/MainHero";
import CustomCursor from "../../components/ui/CustomCursor";
export default function D() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <main className="bg-black text-white relative">
        <Hero />
        <WorkShowcase />
        {/* Fill other curated case structures or brand values section */}
      </main>
    </SmoothScroll>
  );
}