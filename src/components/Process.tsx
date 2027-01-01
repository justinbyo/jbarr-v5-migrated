interface Step {
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    title: "You email me",
    description:
      "Tell me what’s stuck and what you’ve tried. If I’m not the right person, I’ll say so.",
  },
  {
    title: "You get a one-page plan",
    description:
      "If it’s a fit, we’ll set up a call. Then I’ll write up what you’ll get, when, and what it costs.",
  },
  {
    title: "You see work early",
    description:
      "I share work as it happens, so you can change direction while it’s still cheap.",
  },
];

export default function Process() {
  return (
    <section className="process">
      <h2 className="section--heading">How it works</h2>
      <ol className="process--list">
        {STEPS.map((step, i) => (
          <li key={step.title} className="process--step">
            <h3>{`${i + 1}. ${step.title}`}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
