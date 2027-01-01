export default function Hero() {
  return (
    <section className="hero">
      <p className="hero--greeting">Hey, I&rsquo;m Justin ✌️</p>
      <h1 className="hero--headline">
        I make the apps and websites people depend on easier to use.
      </h1>
      <p className="hero--intro">
        I work closely with your team and your customers to get to the root of the problem and
        figure out the right solution. Then I design and build it.
      </p>
      <p className="hero--intro">
        I&rsquo;ve done it for GitHub&rsquo;s 180 million users, for Nissan&rsquo;s research lab,
        and for a security startup that sold for $825 million.
      </p>
      <div className="hero--actions">
        <a href="#contact" className="action action--primary">
          Tell me about your project
        </a>
        <a href="#work" className="action action--secondary">
          See my past work
        </a>
      </div>
    </section>
  );
}
