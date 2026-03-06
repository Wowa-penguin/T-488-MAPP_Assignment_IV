"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { Song } from "@/types/song";
import TrackEndpoint from "@/api/trackEndpoint";

import "./playerBar.css";

const PlayerBar = () => {
  const { songPlaying } = useAppContext();
  const [currSong, setCurrSong] = useState<Song>();

  useEffect(() => {
    async function load() {
      try {
        if (songPlaying !== -1) {
          const getSongList = await TrackEndpoint(songPlaying);
          setCurrSong(getSongList.results[0]);
        }
      } catch (err) {
        console.error("Failed to load recipes:", err);
      }
    }
    load();
  }, [songPlaying]);

  return (
    <footer>
      <div className="footer-div">
        {songPlaying != -1 && currSong ? (
          <div className="playerBar-parent">
            <Image
              src={currSong.artworkUrl100}
              alt="artwork"
              width={100}
              height={100}
            />
            <div className="names">
              <p>{currSong.trackName}</p>
              <p>{currSong.artistName}</p>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </footer>
  );
};

export default PlayerBar;
