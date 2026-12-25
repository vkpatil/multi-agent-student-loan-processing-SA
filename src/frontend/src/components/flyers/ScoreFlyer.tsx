import { FlyerFooter } from "./FlyerFooter";

const dialSegments = [
  { fill: "#fff1ea", d: "M48.0 280.0 A272 272 0 0 1 97.2 124.0 L174.2 177.9 A178 178 0 0 0 142.0 280.0 Z" },
  { fill: "#f6cbd3", d: "M102.8 116.3 A272 272 0 0 1 231.4 22.8 L262.0 111.7 A178 178 0 0 0 177.8 172.9 Z" },
  { fill: "#d984a6", d: "M240.5 19.9 A272 272 0 0 1 399.5 19.9 L372.0 109.8 A178 178 0 0 0 268.0 109.8 Z" },
  { fill: "#97468a", d: "M408.6 22.8 A272 272 0 0 1 537.2 116.3 L462.2 172.9 A178 178 0 0 0 378.0 111.7 Z" },
  { fill: "#4d1f5c", d: "M542.8 124.0 A272 272 0 0 1 592.0 280.0 L498.0 280.0 A178 178 0 0 0 465.8 177.9 Z" },
];

const steps = [
  { title: "Read the documents", description: "AI pulls out details you can search." },
  { title: "Verify and find the gaps", description: "See risk factors and what needs correcting." },
  { title: "Fix the issues", description: "A person reviews each one and corrects it." },
  { title: "Check the score and submit", description: "Look back at past submissions too." },
];

export function ScoreFlyer({ productName }: { productName: string }) {
  return (
    <article className="flyer flyer-score">
      <header className="flyer-hero">
        <div className="flyer-brand">{productName}</div>
        <h1>Know before<br />you submit</h1>
        <svg
          role="img"
          aria-label="Dial showing how likely a loan is to be accepted, from less likely to more likely"
          className="flyer-dial"
          width="640"
          height="280"
          viewBox="0 0 640 280"
        >
          {dialSegments.map(({ fill, d }) => <path key={fill} d={d} fill={fill} />)}
          <path d="M313 272 L434 143 L327 288 Z" fill="#2b1233" />
          <circle cx="320" cy="280" r="26" fill="#2b1233" />
          <g fontFamily="Inter, Arial, sans-serif" fontSize="16" fontWeight="600" fill="#2b1233">
            <text x="154" y="268">Less likely</text>
            <text x="486" y="268" textAnchor="end">More likely</text>
          </g>
        </svg>
      </header>

      <section className="flyer-body">
        <div className="flyer-intro">
          <p className="flyer-lead">
            {productName} uses AI to show how likely a student loan, a phone loan or a home mortgage
            for Fannie Mae or Freddie Mac is to be accepted, while you can still fix the file.
          </p>
          <p>For loan processors, loan officers, decision makers and compliance officers</p>
        </div>
        <div className="flyer-steps">
          {steps.map(({ title, description }) => (
            <div key={title} className="flyer-step">
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <FlyerFooter>
        {productName} is not affiliated with, approved by or endorsed by Fannie Mae or Freddie Mac.
        It does not process loans, make loans or make credit decisions. The lender makes every loan
        decision and submission. Scores are estimates and do not guarantee acceptance. The dial is an
        illustration.
      </FlyerFooter>
    </article>
  );
}
