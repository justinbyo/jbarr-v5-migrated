interface Step {
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    title: "Reach out",
    description:
      "Tell me about the problem you’re trying to solve and what you’ve tried. If I’m not the right person, I’ll say so.",
  },
  {
    title: "You get a plan and proposal",
    description:
      "If it’s a fit, we’ll set up a call. Then I’ll write up what you’ll get, when, and what it costs.",
  },
  {
    title: "Early and regular communication",
    description:
      "I share work as it happens and get feedback, in the channels you use.",
  },
  {
    title: "Delivery",
    description:
      "You get the finished work, plus the files, notes, and walkthrough your team needs for handoff.",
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
