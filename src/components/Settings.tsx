import { useRef, useState } from "react";
import "../styles/Settings.css";
import TextBubble from "./TextBubble";
import { useClickOutside } from "../hooks/useClickOutside";
import { STORAGE_KEYS } from "../storage";

// clears the chosen data, then reloads so every widget starts fresh
function clearAndReload(clear: () => void) {
  clear();
  window.location.reload();
}

const CLEAR_OPTIONS = [
  { label: "Clear all your links", clear: () => localStorage.removeItem(STORAGE_KEYS.links) },
  { label: "Clear all your todos", clear: () => localStorage.removeItem(STORAGE_KEYS.todos) },
  { label: "Clear all your data", clear: () => localStorage.clear() },
];

const Settings = () => {
  const [hovering, setHovering] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useClickOutside(containerRef, () => setShowBubble(false));

  return (
    <div ref={containerRef} className="settingButtonContainer">
      <p
        className={`setting ${hovering ? "rotateSetting" : ""}`}
        onMouseOver={() => setHovering(true)}
        onMouseOut={() => setHovering(false)}
        onClick={() => setShowBubble(!showBubble)}
      >
        <i className="fa fa-cog" aria-hidden="true"></i>
      </p>
      <TextBubble className={`speech-bubble bottom-speech-bubble setting-bubble ${showBubble ? "bottom-bubble-show" : ""}`}>
        <div>
          <div className="setting-header">
            <h3 className="setting-content">
              Settings
              <i className="fa fa-cog setting-content" aria-hidden="true"></i>
            </h3>
          </div>
          <form onSubmit={(e) => e.preventDefault()}>
            {CLEAR_OPTIONS.map(({ label, clear }) => (
              <div className="settingContainer" key={label}>
                <p className="setting-content">{label}</p>
                <input type="submit" value="Clear" aria-label={label} onClick={() => clearAndReload(clear)} />
              </div>
            ))}
          </form>
        </div>
      </TextBubble>
    </div>
  );
};

export default Settings;
