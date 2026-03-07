"use client";

import { useEffect, useState } from "react";

import AlbumCard from "../albumCard";
import Loading from "../loading";
import SongEndpoint from "@/api/songEndpoint";
import { Song, SongObject } from "@/types/song";

import "./songList.css";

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
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="song-list-parent">
          {songList &&
            songList.map((song) => (
              <AlbumCard
                key={song.trackId}
                collectionId={song.collectionId}
                songId={song.trackId}
                trackName={song.trackName}
                artistName={song.artistName}
                albumImg={song.artworkUrl100}
              />
            ))}
        </div>
      )}
    </>
  );
};

export default SongList;
