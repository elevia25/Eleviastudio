import Image from "next/image";
import styles from "../home.module.css";

const founders = [
  {
    name: "Khushi Prajapati",
    firstName: "Khushi",
    signature: "Khushi P.",
    role: "Founder & creative lead",
    portrait: "/about/Khushi.jpeg",
    quote: "I’d rather understand your business than just post for it.",
    bio: "No hand-offs, no templates. You work directly with the person shaping your brand — from the first conversation to the last reel.",
  },
  {
    name: "Ravi Prajapati",
    firstName: "Ravi",
    signature: "Ravi P.",
    role: "Founder & the builder",
    portrait: "/about/Ravi.jpeg",
    quote: "I used to build systems. Now, I build brands.",
    bio: "From engineering logic to creative thinking.",
  },
];

export function Founders() {
  return (
    <section id="hi" className={styles.founders} aria-labelledby="home-founders">
      <div className={styles.container}>
        <h2 className="sr-only" id="home-founders">Meet the founders</h2>
        {founders.map(({ name, firstName, signature, role, portrait, quote, bio }, index) => (
          <article className={styles.founder} key={name}>
            <div className={styles.founderArt}>
              <div className={styles.portrait}>
                <Image src={portrait} alt={name} fill sizes="(max-width: 528px) calc(100vw - 48px), 480px" />
              </div>
              <span className={styles.founderRole}>{role}</span>
            </div>
            <div className={styles.founderCopy}>
              {index === 0 && <p className={styles.label}>(05) Hello</p>}
              <h3 className={styles.founderTitle}>
                I’m {firstName}. <span className={styles.italic}>{quote}</span>
              </h3>
              <p className={styles.founderBio}>{bio}</p>
              <p className={`${styles.signature} ${styles.italic}`}>{signature}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
