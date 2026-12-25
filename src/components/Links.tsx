import { useRef, useState, type FormEvent, type Ref } from "react";
import "../styles/Links.css";
import "../styles/TextBubble.css";
import TextBubble from "./TextBubble";
import { useClickOutside } from "../hooks/useClickOutside";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { STORAGE_KEYS } from "../storage";
import { isHttpUrl } from "../utils";

interface SavedLink {
  name: string;
  link: string;
}

interface LinkItemProps {
  link: SavedLink;
  onRemove: () => void;
}

const LinkItem = ({ link, onRemove }: LinkItemProps) => (
  <div className="link">
    <a href={link.link} className="link-content">
      <i className="fa fa-globe link-content" aria-hidden="true"></i>
      {link.name}
    </a>
    <button onClick={onRemove} aria-label={`Delete ${link.name}`}>
      <i className="fa fa-trash link-content" aria-hidden="true"></i>
    </button>
  </div>
);

interface LinkFormProps {
  visible: boolean;
  onAdd: (link: SavedLink) => void;
  inputRef: Ref<HTMLInputElement>;
}

const LinkForm = ({ visible, onAdd, inputRef }: LinkFormProps) => {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim() === "" || !isHttpUrl(url.trim())) return;
    onAdd({ name: name.trim(), link: url.trim() });
    setName("");
    setUrl("");
  };

  return (
    <form className={`linkForm ${visible ? "linkForm-show" : ""}`} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="link-input link-content"
        value={name}
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <input type="text" className="link-input link-content" value={url} placeholder="Link" onChange={(e) => setUrl(e.target.value)} />
      <input className="link-submit-btn" type="submit" value="Add Link" />
    </form>
  );
};

const Links = () => {
  const [links, setLinks] = useLocalStorage<SavedLink[]>(STORAGE_KEYS.links, []);
  const [showBubble, setShowBubble] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useClickOutside(containerRef, () => setShowBubble(false));

  const addLink = (link: SavedLink) => setLinks((current) => [...current, link]);
  const removeLink = (index: number) => setLinks((current) => current.filter((_, i) => i !== index));

  const addFirstLink = () => {
    setShowForm(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="linksContainer">
      <p className="links-btn" onClick={() => setShowBubble(!showBubble)}>
        <i className="fa fa-link" aria-hidden="true"></i>Links
      </p>
      <TextBubble className={`speech-bubble top-speech-bubble link-bubble ${showBubble ? "top-bubble-show" : ""}`}>
        <div>
          <div className="link-header">
            <h3 className="link-content">
              Saved Links
              <i className="fa fa-external-link link-content" aria-hidden="true"></i>
            </h3>
          </div>
          <div className="link-list">
            {links.length > 0 ? (
              links.map((link, index) => <LinkItem key={index} link={link} onRemove={() => removeLink(index)} />)
            ) : (
              <div className="no-link-container">
                <p className="link-content">Add a link to get started</p>
                <button className="no-link-btn" onClick={addFirstLink}>
                  New Link
                </button>
              </div>
            )}
            <button className="show-hide-addlink-btn link-content" onClick={() => setShowForm(!showForm)}>
              <i className={`fa ${showForm ? "fa-minus" : "fa-plus"} link-content`} aria-hidden="true"></i>
              {showForm ? "Close" : "Open"}
            </button>
            <LinkForm visible={showForm} onAdd={addLink} inputRef={inputRef} />
          </div>
        </div>
      </TextBubble>
    </div>
  );
};

export default Links;
