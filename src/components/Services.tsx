interface Service {
  quote: string;
  name: string;
  description: string;
  deliverables: string[];
  timing: string;
}

const SERVICES: Service[] = [
  {
    quote: "“People get stuck in our app, and we’re not sure why.”",
    name: "UX teardown",
    description:
      "I go through your app or website as a customer would, find what’s getting in their way, and tell you what to fix first.",
    deliverables: [
      "A written review with screenshots",
      "A comparison with your competitors",
      "A ranked list of fixes",
      "A call to walk through it all",
    ],
    timing: "About two weeks",
  },
  {
    quote: "“We keep guessing what our customers need.”",
    name: "Customer interviews",
    description:
      "I talk with the people who use your product, find out what they’re trying to do and what gets in their way, and help you decide what to solve first.",
    deliverables: [
      "An interview plan and questions",
      "One-on-one interviews with your customers",
      "The patterns I heard, in their own words",
      "A ranked list of problems to solve",
    ],
    timing: "Three to four weeks",
  },
  {
    quote: "“We have an idea, but no way to know if it’s worth building.”",
    name: "Prototype sprint",
    description:
      "I design your idea, build a version people can click through, and test it with real customers.",
    deliverables: [
      "Wireframes and a product plan",
      "A working prototype, built with AI",
      "What we learned from customer tests",
      "Advice to build it, change it or stop",
    ],
    timing: "Four to six weeks",
  },
  {
    quote: "“We’re building, but nobody owns what comes next.”",
    name: "Fractional product lead",
    description:
      "I run product for you part-time, so your developers or agency always know what to build next.",
    deliverables: [
      "A roadmap with clear priorities",
      "Design direction and feedback",
      "Weekly check-ins with your developers",
      "Ongoing customer research",
    ],
    timing: "Part-time, month to month",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services--inner">
        <h2 className="section--heading">Four ways to work together</h2>
        <p className="services--intro">
          Start small. If the first project earns its keep, we do the next one.
        </p>
        <ul className="services--list">
          {SERVICES.map((service) => (
            <li key={service.name} className="service">
              <p className="service--quote">{service.quote}</p>
              <h3>{service.name}</h3>
              <p className="service--description">{service.description}</p>
              <p className="service--label">You get</p>
              <ul className="service--deliverables">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>{deliverable}</li>
                ))}
              </ul>
              <p className="service--timing">{service.timing}</p>
            </li>
          ))}
        </ul>
        <div className="services--build">
          <h3>Ready to build the real thing?</h3>
          <p>For a smaller website or app, I can design and build the finished product myself.</p>
          <p>
            For something bigger, I&rsquo;ll work with your developers or agency from design
            through launch.
          </p>
        </div>
      </div>
    </section>
  );
}
