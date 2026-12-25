import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import "../styles/CustomCheckmark.css";
import "../styles/MainFocus.css";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { STORAGE_KEYS } from "../storage";

interface Goal {
  goal: string;
  cleared: boolean;
}

// matches the fade animation length in MainFocus.css
const FADE_DURATION = 600;

const MainFocus = () => {
  const [goal, setGoal] = useLocalStorage<Goal | null>(STORAGE_KEYS.goal, null);
  // a goal completed in a previous session is not shown again
  const [showGoal, setShowGoal] = useState(() => goal !== null && !goal.cleared);
  const [fading, setFading] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [draft, setDraft] = useState("");
  const fadeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(fadeTimer.current), []);

  // fades the current view out, then swaps it after the animation
  const fadeThen = (swap: () => void) => {
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      swap();
      setFading(false);
    }, FADE_DURATION);
  };

  const enterGoal = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || fading || draft.trim() === "") return;
    setGoal({ goal: draft.trim(), cleared: false });
    fadeThen(() => setShowGoal(true));
  };

  const toggleGoal = () => {
    setGoal((current) => current && { ...current, cleared: !current.cleared });
  };

  const closeGoal = () => {
    fadeThen(() => {
      setGoal(null);
      setDraft("");
      setShowGoal(false);
    });
  };

  const completed = goal?.cleared ?? false;

  return (
    <div className="mainFocusContainer">
      {!showGoal && (
        <div className={fading ? "fadeOutAnim" : "fadeInAnim"}>
          <p>What is your main focus for today?</p>
          <input aria-label="Main focus" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={enterGoal} disabled={fading} />
        </div>
      )}
      {showGoal && goal && (
        <div className={fading ? "fadeOutAnim" : "fadeInAnim"} onMouseOver={() => setHovering(true)} onMouseOut={() => setHovering(false)}>
          <p>Today's Goal</p>
          <div className="todayGoalContainer">
            <label className={`checkmarkContainer ${hovering ? "fadeIn" : ""}`}>
              <input type="checkbox" aria-label="Complete goal" checked={completed} onChange={toggleGoal} />
              <span className="checkmark"></span>
            </label>
            <p className={`goalText ${completed ? "strikethroughGoalText" : ""}`}>{goal.goal}</p>
            <button className={`cancelBtn ${completed ? "rotate" : ""} ${hovering ? "fadeIn" : ""}`} onClick={closeGoal} aria-label="Remove goal">
              <i className="fa fa-times" aria-hidden="true"></i>
            </button>
          </div>
          <p className={`goalSuccessText ${completed ? "fadeInOutAnim" : ""}`}>Nicely done!</p>
        </div>
      )}
    </div>
  );
};

export default MainFocus;
