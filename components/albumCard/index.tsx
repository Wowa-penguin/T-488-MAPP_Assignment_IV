import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";

import { useAppContext } from "@/context/AppContext";

import "./albumCard.css";

interface AlbumCardProps {
  songId: number;
  collectionId: number;
  trackName: string;
  artistName: string;
  albumImg: string;
}

const AlbumCard = ({
  songId,
  collectionId,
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
      <Link href={`album/${collectionId}`}>
        <Image src={albumImg} alt="albumImg" width={100} height={100} />
      </Link>
      <div className="track-artist-names">
        <Link href={`album/${collectionId}`}>
          <p className="font-bold">{trackName}</p>
        </Link>
        <p>{artistName}</p>
      </div>
      <button className="play-song" onClick={handlePlaySong}>
        <FaPlay />
      </button>
    </div>
  );
};

export default AlbumCard;
