import AlbumDetails from "@/components/albumDetails";

const AlbumDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  return (
    <>
      <AlbumDetails id={slug} />
    </>
  );
};

export default AlbumDetailsPage;
