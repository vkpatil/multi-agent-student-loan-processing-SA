import { FlyerFooter } from "./FlyerFooter";
import { LoanDocumentsIllustration } from "./LoanDocumentsIllustration";

const features = [
  { title: "Search and verify", description: "Look up details and check what the AI read." },
  { title: "See risk factors", description: "Know what could hold up an application." },
  { title: "Identify gaps", description: "Spot what is missing or needs correcting." },
  { title: "Mitigate risks", description: "A person reviews each issue and corrects it." },
  { title: "Review history", description: "Look back at what your team submitted." },
  { title: "Check the score", description: "See how likely the loan is to be accepted." },
];

export function OverviewFlyer({ productName }: { productName: string }) {
  return (
    <article className="flyer flyer-overview">
      <header className="flyer-hero">
        <LoanDocumentsIllustration />
        <div className="flyer-brand">{productName}</div>
        <h1>More loans,<br />less manual<br />work</h1>
        <p>
          When applications pile up, {productName} uses AI to read the documents, so your team can
          qualify more student loans, phone loans and home mortgages for Fannie Mae or Freddie Mac
          with speed, accuracy and precision.
        </p>
      </header>

      <section className="flyer-body">
        <h2>Find the risks and gaps before you submit</h2>
        <p className="flyer-audience">For loan processors, loan officers, decision makers and compliance officers</p>
        <div className="flyer-features">
          {features.map(({ title, description }) => (
            <div key={title} className="flyer-feature">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <FlyerFooter>
        {productName} is not affiliated with, approved by or endorsed by Fannie Mae or Freddie Mac.
        It does not process loans, make loans or make credit decisions. The lender makes every loan
        decision and submission. Scores are estimates and do not guarantee acceptance. Documents are
        illustrations.
      </FlyerFooter>
    </article>
  );
}
