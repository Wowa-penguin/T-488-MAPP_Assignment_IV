"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";

import "./search.css";
import SongList from "../songList";

const Search = () => {
  const [input, setInput] = useState<string>("");
  const [loadSongs, setLoadSongs] = useState<boolean>(false);

  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && input) {
      if (input.length > 0) setLoadSongs(true);
    } else setLoadSongs(false);
  };

  return (
    <div className="search-parent">
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search"
          value={input}
          onKeyDown={handleOnKeyDown}
          onChange={(event) => setInput(event.target.value)}
        />
      </div>
      {loadSongs && input ? <SongList query={input} /> : <></>}
    </div>
  );
};
export default Search;
