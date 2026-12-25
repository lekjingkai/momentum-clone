import type { ReactNode } from "react";
import "../styles/TextBubble.css";

interface TextBubbleProps {
  className: string;
  children: ReactNode;
}

const TextBubble = ({ className, children }: TextBubbleProps) => <div className={className}>{children}</div>;

export default TextBubble;
