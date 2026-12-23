import { Button, ProjectGrid, SectionHeading } from "../../studio/shared";
import styles from "../home.module.css";

export function Work() {
  return (
    <section className={`work-section studio-section ${styles.work}`} id="work">
      <div className="studio-wrap">
        <SectionHeading
          eyebrow="A look at what we do"
          title="Ideas out in the world."
          description="A glimpse into the businesses we’ve worked with, the stories we’ve helped tell and the ideas we’ve brought to life."
        />
        <ProjectGrid />
        <div className="section-action" data-reveal="up">
          <Button href="/work">Explore Our Work</Button>
        </div>
      </div>
    </section>
  );
}
