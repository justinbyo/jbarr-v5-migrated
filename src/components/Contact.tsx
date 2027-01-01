export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact--inner">
        <h2 className="contact--heading">Tell me what&rsquo;s stuck</h2>
        <p className="contact--intro">
          A few sentences is plenty. I read every email myself and reply within a few days.
        </p>
        <div className="contact--actions">
          <a
            href="mailto:justin@jbarr.co?subject=Project%20for%20Justin"
            className="action action--contact"
          >
            Email me
          </a>
          <a href="mailto:justin@jbarr.co" className="contact--email">
            justin@jbarr.co
          </a>
        </div>
      </div>
    </section>
  );
}
