import { ReactNode } from "react";
import { Search } from "lucide-react";
import { Badge } from "../ui/badge";
import { FlyerFooter } from "./FlyerFooter";

type Tone = "done" | "attention" | "progress";

function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <Badge className={`flyer-status flyer-status-${tone}`}>{children}</Badge>;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flyer-row">
      <span>{label}</span>
      {children}
    </div>
  );
}

const features: { title: string; description: string; screen: ReactNode }[] = [
  {
    title: "Search the documents",
    description: "Look up details without paging through.",
    screen: (
      <>
        <div className="flyer-search">
          <Search aria-hidden="true" size={18} strokeWidth={2.5} />
          <span>monthly income</span>
        </div>
        <Row label="Pay stub, page 1"><span className="flyer-match">$7,450.00</span></Row>
      </>
    ),
  },
  {
    title: "Verify the information",
    description: "Check what the AI read against the page.",
    screen: (
      <>
        <Row label="Employer name"><Status tone="done">Verified</Status></Row>
        <Row label="Account balance"><Status tone="attention">To verify</Status></Row>
      </>
    ),
  },
  {
    title: "See the risks and gaps",
    description: "Know what could hold up the application.",
    screen: (
      <>
        <Row label="Income needs a closer look"><Status tone="attention">Risk</Status></Row>
        <Row label="Bank statement, page 3 missing"><Status tone="attention">Gap</Status></Row>
      </>
    ),
  },
  {
    title: "Fix issues with a person in charge",
    description: "Someone reviews each one and corrects it.",
    screen: (
      <>
        <Row label="Bank statement, page 3"><Status tone="done">Corrected</Status></Row>
        <Row label="Income"><Status tone="progress">In review</Status></Row>
      </>
    ),
  },
  {
    title: "Score the chance of acceptance",
    description: "See how likely the loan is to be accepted.",
    screen: (
      <div className="flyer-scale">
        <div className="flyer-scale-bar"><i /><i /><i /><i /><i /><b /></div>
        <div className="flyer-scale-labels"><span>Less likely</span><span>More likely</span></div>
      </div>
    ),
  },
  {
    title: "Review the submission history",
    description: "Look back at what your team submitted.",
    screen: (
      <>
        <Row label="Application A"><span>Submitted Dec 4</span></Row>
        <Row label="Application B"><span>Submitted Dec 11</span></Row>
      </>
    ),
  },
];

export function FeaturesFlyer({ productName }: { productName: string }) {
  return (
    <article className="flyer flyer-screens">
      <header className="flyer-hero">
        <div className="flyer-brand">{productName}</div>
        <h1>Search, verify,<br />fix, submit</h1>
        <p>
          AI reads the loan documents, so processors, loan officers, decision makers and compliance
          officers can qualify more student loans, phone loans and home mortgages for Fannie Mae or
          Freddie Mac.
        </p>
      </header>

      <section className="flyer-body">
        <div className="flyer-screen-grid">
          {features.map(({ title, description, screen }) => (
            <div key={title}>
              <div className="flyer-screen">{screen}</div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <FlyerFooter>
        Illustrated screens with sample data. {productName} is not affiliated with, approved by or
        endorsed by Fannie Mae or Freddie Mac. It does not process loans, make loans or make credit
        decisions. The lender makes every loan decision and submission. Scores are estimates and do
        not guarantee acceptance.
      </FlyerFooter>
    </article>
  );
}
