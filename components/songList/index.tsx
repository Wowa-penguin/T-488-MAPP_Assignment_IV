"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import SongEndpoint from "@/api/songEndpoint";
import { Song, SongObject } from "@/types/song";

interface SongListProps {
  query: string;
}

const SongList = ({ query }: SongListProps) => {
  const [songList, setSongList] = useState<Song[]>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        const getSongList: SongObject = await SongEndpoint(query);
        setSongList(getSongList.results);
      } catch (err) {
        console.error("Failed to load recipes:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [query]);

  return (
    <div>
      {loading ? (
        <p>Loding</p>
      ) : (
        <>
          {songList &&
            songList.map((song) => (
              <div key={song.trackId}>
                <p>{song.artistName}</p>
                <Image
                  src={song.artworkUrl100}
                  alt="Idk"
                  width={100}
                  height={100}
                />
              </div>
            ))}
        </>
      )}
    </div>
  );
};

export default SongList;
