import "../styles/Clock.css";
import { useNow } from "../hooks/useNow";
import { formatClock } from "../utils";

const Clock = () => {
  const now = useNow();

  return (
    <div>
      <h1 className="clock">{formatClock(now)}</h1>
    </div>
  );
};

export default Clock;
