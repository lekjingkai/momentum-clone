import type { ReactNode } from "react";
import "../styles/Top.css";

interface TopProps {
  left: ReactNode;
  right: ReactNode;
}

// container for the top contents i.e header/nav
const Top = ({ left, right }: TopProps) => (
  <div className="top-row">
    <div className="top-left">{left}</div>
    <div className="top-right">{right}</div>
  </div>
);

export default Top;
