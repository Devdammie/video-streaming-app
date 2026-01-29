export default function Tabs() {
  return (
    <div className="sticky top-[64px] z-10 bg-background-light dark:bg-background-dark border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex">
        <Tab active>My Videos</Tab>
        <Tab>Saved</Tab>
      </div>
    </div>
  );
}

function Tab({ active, children }) {
  return (
    <button
      className={`flex-1 py-4 text-sm font-bold ${
        active
          ? "border-b-4 border-primary text-zinc-900 dark:text-white"
          : "text-zinc-500 dark:text-zinc-400"
      }`}
    >
      {children}
    </button>
  );
}
