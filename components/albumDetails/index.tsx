"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { Song, Collextion } from "@/types/song";
import Loading from "../loading";
import TrackEndpoint from "@/api/trackEndpoint";
import AlbumCard from "../albumCard";
import "./albumDetails.css";

interface AlbumDetailsProps {
  id: string;
}

const AlbumDetails = ({ id }: AlbumDetailsProps) => {
  const [albums, setAlbums] = useState<Song[]>([]);
  const [collection, setCollection] = useState<Collextion | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const getAlbum = await TrackEndpoint(Number(id));
        setCollection(getAlbum.results[0]);
        setAlbums(getAlbum.results.slice(1));
      } catch (err) {
        console.error("Failed to load album:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  console.log(collection);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="album-details-parent">
          {collection && (
            <>
              <Image
                src={collection.artworkUrl100}
                alt="ArtWork"
                width={150}
                height={150}
              />

              <div className="album-info">
                <h1>{collection.collectionName}</h1>
                <h2>{collection.primaryGenreName}</h2>
              </div>

              <div className="album-cards">
                {albums.map((album) => (
                  <AlbumCard
                    key={album.trackId}
                    collectionId={album.collectionId}
                    songId={album.trackId}
                    trackName={album.trackName}
                    artistName={album.artistName}
                    albumImg={album.artworkUrl100}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AlbumDetails;
