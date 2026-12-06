
import { Headset } from "lucide-react";
import "./SupportHeader.scss";

export default function SupportHeader() {
  return (
    <section className="support-header">
      <div className="support-header__icon">
        <Headset size={34} strokeWidth={2} />
      </div>

      <div className="support-header__content">
        <h1>Help & Support</h1>
        <p>
          Have a question, issue, or feedback? Reach out to our support team.
        </p>
      </div>
    </section>
  );
}
