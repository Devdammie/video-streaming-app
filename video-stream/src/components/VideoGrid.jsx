function VideoGrid({ videos }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-2 p-2">
      {videos.map((video, i) => (
        <VideoCard key={i} {...video} />
      ))}
    </div>
  );
}

function VideoCard({ title, views, image }) {
  return (
    <div
      className="aspect-[9/16] rounded-lg bg-cover bg-center p-2.5 flex flex-col justify-end"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.5), rgba(0,0,0,0.1)), url(${image})`,
      }}
    >
      <p className="text-sm font-bold text-white line-clamp-2">{title}</p>
      <p className="text-xs text-zinc-300">{views}</p>
    </div>
  );
}
export default VideoGrid;