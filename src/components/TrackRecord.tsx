interface Company {
  name: string;
  note?: string;
  about: string;
  role: string;
}

const COMPANIES: Company[] = [
  {
    name: "GitHub",
    about: "The platform 180 million people use to store, share and build software.",
    role: "Led redesigns of its navigation, signup and homepage, and the design system behind them.",
  },
  {
    name: "Signal Sciences",
    note: "Acquired by Fastly for $825 million",
    about: "Security software that protects websites and apps from attack.",
    role: "Early product and design leader. Helped it grow from dozens of business customers to hundreds.",
  },
  {
    name: "Carbon Five",
    note: "Now West Monroe",
    about: "A studio that companies hire to design and build new products.",
    role: "Lead designer and product owner for clients including Nissan, across web and mobile.",
  },
  {
    name: "Media Temple",
    note: "Acquired by GoDaddy",
    about: "The web hosting company behind more than 1.5 million websites.",
    role: "Led the design of its award-winning website and the account dashboard used by its 125,000 customers.",
  },
  {
    name: "Flavorus",
    note: "Acquired by See Tickets",
    about: "Online ticketing for live events, based in Los Angeles.",
    role: "Designer and front-end developer.",
  },
];

export default function TrackRecord() {
  return (
    <section className="track-record" id="record">
      <h2 className="section--heading">Where I&rsquo;ve done it</h2>
      <ul className="track-record--list">
        {COMPANIES.map((company) => (
          <li key={company.name} className="track-record--item">
            <div className="track-record--company">
              <h3>{company.name}</h3>
              {company.note && <p>{company.note}</p>}
            </div>
            <p className="track-record--about">{company.about}</p>
            <p>{company.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
