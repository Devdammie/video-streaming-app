export default function ProfileStats() {
  return (
    <div className="flex gap-4 px-4 py-3">
      <Stat label="Videos" value="15" />
      <Stat label="Followers" value="1.2k" />
      <Stat label="Likes" value="24k" />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex-1">
      <p className="text-xl font-bold text-zinc-900 dark:text-white">{value}</p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
    </div>
  );
}
