const ArtworkEndpoint = async (query: string) => {
  const res = await fetch(
    `https://itunes.apple.com/search?term=${query}&entity=song&limit=12`,
  );

  if (!res.ok) throw new Error("faild to get ArtWork");

  return res.json();
};

export default ArtworkEndpoint;
