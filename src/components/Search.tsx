import { useState, type FormEvent } from "react";
import "../styles/Search.css";
import { googleSearchUrl } from "../utils";

const Search = () => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim() !== "") {
      window.location.assign(googleSearchUrl(query));
    }
  };

  return (
    <div className="searchContainer">
      <form
        onSubmit={handleSubmit}
        className={`searchForm ${focused ? "searchFormFocus" : ""}`}
        onMouseOver={() => setHovered(true)}
        onMouseOut={() => setHovered(false)}
      >
        <label>
          <i className={`fa fa-search searchIcon ${hovered || focused ? "searchIconFocus" : ""}`} aria-hidden="true"></i>
          <input
            className="searchInput"
            type="text"
            aria-label="Search Google"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <i className={`fa fa-google searchIcon ${focused ? "searchIconFocus" : ""}`} aria-hidden="true"></i>
        </label>
      </form>
    </div>
  );
};

export default Search;
