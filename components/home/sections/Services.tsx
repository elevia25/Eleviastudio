import styles from "../home.module.css";

const services = [
  {
    title: "Brand identity",
    description: "Strategy, logo, palette, brand book — designed with purpose.",
  },
  {
    title: "Social & ",
    accent: "reels",
    description: "Calendars, scripts, shoots, edits. 300+ reels and counting.",
  },
  {
    title: "Websites & apps",
    description: "Built from scratch around how your customers decide.",
  },
  {
    title: "Campaigns & ",
    accent: "films",
    description: "Launches, festive moments, brand films that feel like one brand.",
  },
  {
    title: "Performance marketing",
    description: "Ads that amplify a strong brand — never replace one.",
  },
];

export function Services() {
  return (
    <section id="svc" className={styles.services} aria-labelledby="home-services">
      <div className={`${styles.container} ${styles.servicesHeading}`} id="services">
        <h2 id="home-services" className={styles.servicesTitle}>
          What we <span className={styles.italic}>bring to life</span>
        </h2>
        <p className={styles.label}>(03) Hover a service</p>
      </div>
      <ul className={styles.serviceList}>
        {services.map(({ title, accent, description }, index) => (
          <li key={title} className={styles.serviceRow}>
            <span className={`${styles.outline} ${styles.serviceNumber}`} aria-hidden="true">0{index + 1}</span>
            <span className={styles.serviceName}>
              {title}{accent && <span className={styles.italic}>{accent}</span>}
            </span>
            <span className={styles.serviceDescription}>{description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
