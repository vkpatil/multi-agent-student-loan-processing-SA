import { FeaturesFlyer } from "./FeaturesFlyer";
import { OverviewFlyer } from "./OverviewFlyer";
import { ScoreFlyer } from "./ScoreFlyer";
import "../../styles/flyers.css";

const productName = "ViaLoan";

export default function FlyersPage() {
  return (
    <main className="flyers">
      <OverviewFlyer productName={productName} />
      <ScoreFlyer productName={productName} />
      <FeaturesFlyer productName={productName} />
    </main>
  );
}
