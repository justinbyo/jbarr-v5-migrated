// Direct clients, clients through an agency, and employers. Most widely recognized first.
const TEAMS = [
  "GitHub",
  "Microsoft",
  "Nissan",
  "Gap",
  "Farmers Insurance",
  "GoDaddy",
  "Fastly",
  "Chainguard",
  "Occidental College",
];

export default function Teams() {
  return (
    <section className="teams" id="teams">
      <h2 className="section--heading">Teams I&rsquo;ve worked with</h2>
      <ul className="teams--list">
        {TEAMS.map((team) => (
          <li key={team}>{team}</li>
        ))}
      </ul>
    </section>
  );
}
