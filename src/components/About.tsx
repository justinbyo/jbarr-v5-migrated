import fs from "fs";
import path from "path";
import { assetPath } from "@/lib/assetPath";

const PHOTO = "/images/justin.jpg";

export default function About() {
  // The photo is optional: add public/images/justin.jpg and it appears on the next build.
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));

  return (
    <section className={hasPhoto ? "about about--with-photo" : "about"} id="about">
      {hasPhoto && (
        <img className="about--photo" src={assetPath(PHOTO)} alt="Justin Barr Young" />
      )}
      <div className="about--content">
        <h2 className="section--heading">Product, design and code in one person</h2>
        <p>
          I started out designing and coding websites in Los Angeles, then moved into product. I
          still do all three, now with AI tools, so ideas turn into working prototypes fast.
        </p>
        <p>
          I studied urban and environmental policy at Occidental College, and I care about the
          services people rely on every day. I also teach and mentor, including at UCLA.
        </p>
        <p>I live in Los Angeles and work with teams here and remotely.</p>
      </div>
    </section>
  );
}
