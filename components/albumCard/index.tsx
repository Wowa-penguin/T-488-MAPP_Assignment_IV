import Image from "next/image";
import { FaPlay } from "react-icons/fa";

import { useAppContext } from "@/context/AppContext";

import "./albumCard.css";

interface AlbumCardProps {
  songId: number;
  trackName: string;
  artistName: string;
  albumImg: string;
}

const AlbumCard = ({
  songId,
  trackName,
  artistName,
  albumImg,
}: AlbumCardProps) => {
  const { setSongPlaying } = useAppContext();

  const handlePlaySong = () => {
    setSongPlaying(songId);
  };

  return (
    <div className="album-card-parent">
      <Image src={albumImg} alt="albumImg" width={100} height={100} />
      <div className="track-artist-names">
        <p className="font-bold">{trackName}</p>
        <p>{artistName}</p>
      </div>
      <button className="play-song" onClick={handlePlaySong}>
        <FaPlay />
      </button>
    </div>
  );
};

export default AlbumCard;
