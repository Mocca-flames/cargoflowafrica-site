import { PROCESS_STEPS } from "@/lib/data/process-steps";
import styles from "./ProcessMobile.module.css";

const ICONS: Record<string, React.ReactNode> = {
  "file-text": (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <path d="M14 2v6h6"/>
      <path d="M8 13h8"/>
      <path d="M8 17h6"/>
    </svg>
  ),
  search: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  ),
  handshake: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="m11 17 2 2a1.5 1.5 0 0 0 2.12-2.12l-1.41-1.41"/>
      <path d="m14.5 15.5 2 2a1.5 1.5 0 0 0 2.12-2.12l-4.95-4.95a2 2 0 0 0-2.83 0l-.71.71a1.5 1.5 0 0 1-2.12-2.12l1.41-1.41a5 5 0 0 1 6.62-.5l2.96 2.22"/>
      <path d="m3 13 5.5 5.5a1.5 1.5 0 0 0 2.12-2.12L7.5 13.26"/>
      <path d="M3 13V7l3-1"/>
      <path d="M21 13V8l-3-1"/>
      <path d="m7 7 2-2h6l2 2"/>
    </svg>
  ),
  truck: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M10 17H6"/>
      <path d="M14 17h1"/>
      <path d="M14 17V5H3v12h3"/>
      <path d="M14 9h4l3 4v4h-2"/>
      <circle cx="8" cy="17" r="2"/>
      <circle cx="17" cy="17" r="2"/>
      <path d="M14 9v4h7"/>
    </svg>
  ),
  "check-circle": (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9"/>
      <path d="m8 12 2.5 2.5L16.5 8.5"/>
    </svg>
  ),
};

export default function ProcessMobile() {
  return (
    <section
      id="process"
      className={styles.section}
      aria-labelledby="process-heading-mobile"
    >
      <div className={styles.grain} aria-hidden="true" />

      <div className="container">
        <div className={styles.intro}>
          <span className={`section-label ${styles.accentLabel}`}>
            From Requirement to Delivery
          </span>
          <h2 id="process-heading-mobile" className={`font-serif ${styles.heading}`}>
            A straightforward process to keep cargo moving.
          </h2>
          <p className={styles.body}>
            Five structured stages ensuring clear accountability across every corridor.
          </p>
        </div>

        <ol className={styles.timeline} aria-label="Our 5-step process">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className={styles.stepCard}>
              <div className={`font-mono ${styles.nodeMarker}`} aria-hidden="true">
                {step.number}
              </div>

              <div className={styles.stepTop}>
                <div className={styles.iconWrap} aria-hidden="true">
                  {ICONS[step.icon]}
                </div>
                <h3 className={`font-serif ${styles.stepTitle}`}>{step.title}</h3>
              </div>

              <p className={styles.stepBody}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
