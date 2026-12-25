import type { ReactNode } from "react";
import "../styles/Bottom.css";

interface BottomProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}

// container for the bottom contents i.e footer
const Bottom = ({ left, center, right }: BottomProps) => (
  <div className="bottom-row">
    <div className="bottom-left">{left}</div>
    <div className="bottom-center">{center}</div>
    <div className="bottom-right">{right}</div>
  </div>
);

export default Bottom;
