import type { CaseStudyData } from "@/lib/case-studies";
import CaseStudyMedia from "@/components/CaseStudyMedia";

interface CaseStudyProps {
  study: CaseStudyData;
}

export default function CaseStudy({ study }: CaseStudyProps) {
  return (
    <article className="case-study">
      <div className="case-study--content">
        <p className="case-study--employer">{study.employer}</p>
        <h3>{study.title}</h3>
        <p>{study.paragraph}</p>
        {study.bullets.length > 0 && (
          <ul>
            {study.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        )}
        {study.result && <p className="case-study--result">{study.result}</p>}
      </div>
      <div className="case-study--media">
        {study.media.length > 0 ? (
          <CaseStudyMedia media={study.media} alt={study.alt ?? study.title} />
        ) : (
          <div className="case-study--placeholder" />
        )}
      </div>
    </article>
  );
}
