import { useEffect, useRef, useState, type CSSProperties } from "react";

/** `from` and `to` are years with the month as a fraction: July 2024 is 2024.5. */
const JOBS = [
  {
    name: "Netlink Software Group",
    role: "Product Designer",
    dates: "July 2024 to now",
    from: 2024.5,
    to: 2026.83,
  },
  {
    name: "Shanti Infosoft",
    role: "UI/UX Designer",
    dates: "July 2023 to June 2024",
    from: 2023.5,
    to: 2024.5,
  },
  {
    name: "Incscale Technologies",
    role: "UI/UX and Graphic Designer",
    dates: "August 2022 to June 2023",
    from: 2022.58,
    to: 2023.5,
  },
  {
    name: "Aashman Foundation",
    role: "Graphic Designer, volunteer",
    dates: "2021 to 2022",
    from: 2021,
    to: 2023,
  },
];
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

/** So far, so good: the jobs as bars on a line of years. The bars grow when they come into view. */
export function AboutJourney() {
  const list = useRef<HTMLUListElement>(null);
  const [waiting, setWaiting] = useState(true);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const view = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setWaiting(false);
        view.disconnect();
      },
      { threshold: 0.25 },
    );
    view.observe(list.current!);
    return () => view.disconnect();
  }, []);
  return (
    <section className="ab ab-jobs">
      <div className="ab-head">
        <div>
          <h2>
            So far, <span className="ab-blue">so good.</span>
          </h2>
          <p>4+ years in design, 3+ with startups.</p>
        </div>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("site:resume"))}
        >
          Read my resume
        </button>
      </div>
      <ul
        className={`ab-years ${waiting ? "is-waiting" : ""}`}
        ref={list}
        onPointerLeave={() => setOn(0)}
      >
        <li className="ab-axis" aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </li>
        {JOBS.map((j, i) => (
          <li
            key={j.name}
            className={i === on ? "is-on" : ""}
            onPointerEnter={() => setOn(i)}
          >
            <span>
              <b>{j.name}</b>
              {j.role}
              <span className="sr-only">, {j.dates}</span>
            </span>
            <i
              style={
                {
                  "--from": j.from,
                  "--to": j.to,
                  "--wait": `${i * 0.12}s`,
                } as CSSProperties
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
