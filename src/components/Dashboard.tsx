import { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import placeholderImage from "../assets/placeholder.jpg";
import { fetchRandomPhoto, type Photo } from "../api/pexels";
import Clock from "./Clock";
import MainTitle from "./MainTitle";
import MainFocus from "./MainFocus";
import Quote from "./Quote";
import Bottom from "./Bottom";
import Top from "./Top";
import Settings from "./Settings";
import BGCredits from "./BGCredits";
import Todo from "./Todo";
import Search from "./Search";
import Links from "./Links";
import Weather from "./Weather";

interface Background {
  imageUrl: string;
  author: string;
  authorUrl: string;
  photoUrl: string;
}

// shown whenever the Pexels request fails
const PLACEHOLDER_BACKGROUND: Background = {
  imageUrl: placeholderImage,
  author: "Michael Block",
  authorUrl: "https://www.pexels.com/@michael-block-1691617",
  photoUrl: "https://www.pexels.com/photo/photo-of-stream-during-daytime-3225517/",
};

function toBackground(photo: Photo): Background {
  return {
    imageUrl: photo.src.large2x,
    author: photo.photographer,
    authorUrl: photo.photographer_url,
    photoUrl: photo.url,
  };
}

const Dashboard = () => {
  // null while the background photo is still loading
  const [background, setBackground] = useState<Background | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchRandomPhoto(controller.signal)
      .then((photo) => setBackground(photo ? toBackground(photo) : PLACEHOLDER_BACKGROUND))
      .catch(() => {
        // only rejects when aborted on unmount
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="wholeContainer">
      <div>
        {background && (
          <>
            <div className="gradient"></div>
            <div className="bg-image fadeInAnim" style={{ backgroundImage: `url(${background.imageUrl})` }}></div>
          </>
        )}
        <Top
          left={
            <span style={{ display: "flex", width: "100%" }}>
              <Links />
              <Search />
            </span>
          }
          right={<Weather />}
        />
        <div className="body-container">
          <Clock />
          <div className="subbody-container">
            <MainTitle />
            <MainFocus />
          </div>
        </div>
        <Bottom
          left={
            <span style={{ display: "flex", width: "100%" }}>
              <Settings />
              {background && <BGCredits author={background.author} authorUrl={background.authorUrl} url={background.photoUrl} />}
            </span>
          }
          center={<Quote />}
          right={<Todo />}
        />
      </div>
    </div>
  );
};

export default Dashboard;
