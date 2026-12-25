import { ReactNode } from "react";

// Replace these placeholders before printing or sharing the flyers.
const contact = {
  website: "[YOUR WEBSITE]",
  email: "[YOUR EMAIL]",
  phone: "[YOUR PHONE]",
};

interface FlyerFooterProps {
  children: ReactNode;
}

export function FlyerFooter({ children }: FlyerFooterProps) {
  return (
    <footer className="flyer-footer">
      <div className="flyer-footer-row">
        <div className="flyer-cta">Ask for a demo</div>
        <div className="flyer-contact">
          <div>{contact.website}</div>
          <div>{contact.email} or {contact.phone}</div>
        </div>
      </div>
      <p className="flyer-disclaimer">{children}</p>
    </footer>
  );
}
