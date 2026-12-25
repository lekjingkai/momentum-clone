import { useState } from "react";
import NameField from "./NameField";
import { useNow } from "../hooks/useNow";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { STORAGE_KEYS } from "../storage";
import { greetingFor } from "../utils";

const MainTitle = () => {
  const [name, setName] = useLocalStorage(STORAGE_KEYS.name, "");
  const [editing, setEditing] = useState(false);
  const hour = useNow().getHours();

  return (
    <div>
      <NameField value={name} editing={editing} onChange={setName} onStartEdit={() => setEditing(true)} onStopEdit={() => setEditing(false)}>
        <p className="greetingText">{greetingFor(hour)},&nbsp;</p>
      </NameField>
    </div>
  );
};

export default MainTitle;
