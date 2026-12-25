import type { ChangeEvent, KeyboardEvent, ReactNode } from "react";
import "../styles/NameField.css";

interface NameFieldProps {
  value: string;
  editing: boolean;
  onChange: (value: string) => void;
  onStartEdit: () => void;
  onStopEdit: () => void;
  children: ReactNode;
}

const NameField = ({ value, editing, onChange, onStartEdit, onStopEdit, children }: NameFieldProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onStopEdit();
  };

  return (
    <div className="namefieldContainer">
      <div>{children}</div>
      {editing ? (
        <div>
          <input
            value={value}
            onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={onStopEdit}
            aria-label="Your name"
            autoFocus
          />
        </div>
      ) : (
        // a white underline marks the name as blank and waiting to be entered
        <div onClick={onStartEdit} className={`nameText ${value === "" ? "nameText-blank" : ""}`}>
          {value}
        </div>
      )}
    </div>
  );
};

export default NameField;
