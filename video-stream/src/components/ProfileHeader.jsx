export default function ProfileHeader() {
  return (
    <div className="p-4">
      <div className="flex items-center gap-4">
        <div
          className="h-24 w-24 rounded-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwHlJ6nVL9fjm9sqqmn6THXOiGP5Vk7LwUjRKM1Tvj2eP5TPzMx9PgwM9eLPuOgW6EGsbhsCUlYc7vlvtHm2LeElrUfP9-JNWsF0POD7L-3FRKvYnqYfC4mxKCgiRrpPUBb-oZftfY50Rh0QGwncm-clgc1OZQFV2j4QaNJnxUeO8-VfpCEGXvALx3IGfArN-uA3dzQ-c21_j9zhB1pGvdTXbQViqhlsnFXhsiFKhGYKliaixzBLQ2ICb80TAkzJ3z8lHjyr3uIw")',
          }}
        />
        <div>
          <p className="text-[22px] font-bold text-zinc-900 dark:text-white">
            @alexdoe
          </p>
          <p className="text-zinc-500 dark:text-zinc-400">Alex Doe</p>
        </div>
      </div>

      <p className="mt-4 text-zinc-500 dark:text-zinc-400">
        Building cool things and sharing my journey. Student, creator, and
        hackathon enthusiast.
      </p>

      <div className="mt-4 flex gap-3">
        <button className="flex-1 rounded-lg bg-[blue] px-4 py-2 text-sm font-bold text-white cursor-pointer ">
          Edit Profile
        </button>
        <button className="flex-1 rounded-lg bg-zinc-200 dark:bg-zinc-800 px-4 py-2 text-sm font-bold text-zinc-900 dark:text-white cursor-pointer ">
          Share Profile
        </button>
      </div>
    </div>
  );
}
