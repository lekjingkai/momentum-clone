import "../styles/BGCredits.css";

interface BGCreditsProps {
  author: string;
  authorUrl: string;
  url: string;
}

const BGCredits = ({ author, authorUrl, url }: BGCreditsProps) => (
  <div className="BGCreditsContainer">
    <p>Photo by</p>
    <div className="BGauthorContainer">
      <a href={authorUrl}>{author}</a>
      <a href={url} aria-label="View photo on Pexels">
        <i className="fa fa-external-link" aria-hidden="true"></i>
      </a>
    </div>
  </div>
);

export default BGCredits;
