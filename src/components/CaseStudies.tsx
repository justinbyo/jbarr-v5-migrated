import { getCaseStudies } from "@/lib/case-studies";
import CaseStudy from "@/components/CaseStudy";

export default function CaseStudies() {
  const studies = getCaseStudies();

  if (studies.length === 0) return null;

  return (
    <section className="case-studies" id="work">
      <h2 className="section--heading">Work I&rsquo;ve led</h2>
      <div className="case-studies--list">
        {studies.map((study) => (
          <CaseStudy key={study.slug} study={study} />
        ))}
      </div>
    </section>
  );
}
