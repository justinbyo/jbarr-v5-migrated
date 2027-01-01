import { RESUME_URL } from "@/lib/links";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer--inner">
        <span>Made in sunny Los Angeles, where I work remotely 🌴</span>
        <div className="site-footer--links">
          <a href="mailto:justin@jbarr.co">justin@jbarr.co</a>
          <a href="https://linkedin.com/in/justinbarryoung">LinkedIn</a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Resumé
          </a>
        </div>
      </div>
    </footer>
  );
}
