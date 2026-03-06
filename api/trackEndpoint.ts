const TrackEndpoint = async (query: number) => {
  const res = await fetch(`https://itunes.apple.com/lookup?id=${query}`);

  if (!res.ok) throw new Error("faild to get songs");

  return res.json();
};

export default TrackEndpoint;
