import { useEffect, useState } from "react";
import "../styles/Quote.css";
import { fetchRandomQuote, type Quote as QuoteData } from "../api/quotes";
import { shortenQuote } from "../utils";

type QuoteState = { status: "loading" } | { status: "loaded"; quote: QuoteData } | { status: "error" };

const Quote = () => {
  const [state, setState] = useState<QuoteState>({ status: "loading" });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchRandomQuote(controller.signal)
      .then((quote) => setState({ status: "loaded", quote }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  if (state.status === "error") return null;

  const loading = state.status === "loading";
  const quote = state.status === "loaded" ? state.quote : null;
  const hoverHandlers = { onMouseOver: () => setHovering(true), onMouseOut: () => setHovering(false) };

  return (
    <div>
      <div className="quoteContainer">
        <div className="blockContainer quoteBlock">
          <div className="hoverQuote" {...hoverHandlers}>
            {loading && (
              <p>
                <i className="fa fa-spinner spinner2 spinLoading" aria-hidden="true"></i>
              </p>
            )}
            <div className={`quote ${hovering ? "slideUp" : ""} ${loading ? "" : "fadeInAnim"}`}>
              {quote && <p>"{shortenQuote(quote.content)}"</p>}
            </div>
          </div>
        </div>
        <div>
          <div className="blockContainer authorBlock">
            <div className="hoverQuote" {...hoverHandlers}>
              <div className={`author ${hovering ? "slideDownFadeIn" : ""} ${loading ? "notLoaded" : ""}`}>
                <span className={hovering ? "TextSlideDownFadeIn" : ""}>{quote?.originator.name}</span>
                <a href={quote?.url} className={loading ? "notLoaded" : ""} aria-label="View quote source">
                  <i className={`fa fa-external-link ${hovering ? "TextSlideDownFadeIn" : ""}`} aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
