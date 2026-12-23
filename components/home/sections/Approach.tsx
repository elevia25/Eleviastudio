import styles from "../home.module.css";

const steps = [
  ["step one", "Curate", "Understand the business, audience and market first."],
  ["step two", "Create", "Turn strategy into stories, content and campaigns."],
  ["step three", "Elevate", "Stay consistent everywhere — and keep climbing."],
];

const numbers = [
  ["15+", "brands elevated"],
  ["300+", "reels made"],
  ["10+", "websites & apps"],
];

export function Approach() {
  return (
    <>
      <section id="ladder" className={`${styles.container} ${styles.ladder}`} aria-labelledby="home-approach">
        <p className={styles.label} id="home-approach">(04) The Elevia ladder</p>
        <ol className={styles.steps}>
          {steps.map(([step, title, description]) => (
            <li className={styles.step} key={title}>
              <span className={styles.italic}>{step}</span>
              <span className={styles.stepTitle}>{title}</span>
              <span className={styles.stepDescription}>{description}</span>
            </li>
          ))}
        </ol>
      </section>
      <ul className={`${styles.container} ${styles.numbers}`} aria-label="Elevia Studio in numbers">
        {numbers.map(([value, description], index) => (
          <li key={description}>
            <span className={`${styles.number} ${index === 1 ? styles.coral : styles.outline}`}>{value}</span>
            <span className={styles.numberDescription}>{description}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
