import { useCallback, useEffect, useMemo, useRef, useState, memo } from "react";
import {
  Play,
  Pause,
  ThumbsUp,
  Share2,
  Download,
  Bookmark,
  ChevronDown,
} from "lucide-react";

// ---- memoized primitives ----
const ActionButton = memo(function ActionButton({ icon: Icon, label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 rounded-lg py-2.5 text-center transition-shadow bg-gray-200/50 dark:bg-white/10`}
    >
      <div className={`rounded-full p-2.5 ${active ? "bg-blue-500" : "bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white"}`}>
        <Icon size={18} />
      </div>
      <p className={` text-gray-800 dark:text-white text-sm font-medium leading-normal`}>
        {label}
      </p>
    </button>
  );
});

export default function VideoDetailPage() {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [comment, setComment] = useState("");
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(125000);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const isSeekingRef = useRef(false);
  const wasPlayingRef = useRef(false);

  // ---- video handlers (DOM-driven, not controlled) ----
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTime = () => setCurrentTime(video.currentTime);
    const onMeta = () => setDuration(video.duration);
    const onProgress = () => {
      try {
        const b = video.buffered;
        if (b && b.length) {
          const end = b.end(b.length - 1);
          setBufferedPercent((end / video.duration) * 100);
        }
      } catch (e) {
        setBufferedPercent(0);
      }
    };

    video.addEventListener("timeupdate", onTime);
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("progress", onProgress);

    return () => {
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("progress", onProgress);
    };
  }, []);

  const progress = useMemo(() => {
    if (!duration) return 0;
    return (currentTime / duration) * 100;
  }, [currentTime, duration]);

  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // actions
  const handleToggleLike = useCallback(() => {
    setLiked((v) => {
      const next = !v;
      setLikesCount((c) => (next ? c + 1 : c - 1));
      return next;
    });
  }, []);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // fallback
        const el = document.createElement("textarea");
        el.value = url;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleDownload = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const a = document.createElement("a");
    a.href = video.currentSrc || video.src;
    a.download = "video.mp4";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, []);

  const handleSave = useCallback(() => {
    setSaved((s) => !s);
  }, []);

  // seek handlers
  const handleSeekChange = useCallback((e) => {
    const v = Number(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = v;
    setCurrentTime(v);
  }, []);

  const handleSeekMouseDown = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    isSeekingRef.current = true;
    wasPlayingRef.current = !video.paused;
    if (!video.paused) video.pause();
  }, []);

  const handleSeekMouseUp = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    isSeekingRef.current = false;
    if (wasPlayingRef.current) video.play();
  }, []);

  // ---- mock data ----
  const initialComments = [
    {
      id: 1,
      text: "This was an amazing tutorial! Learned so much about state management and responsive design. Thanks for sharing!",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA_mcf8y7A6ZdxpEqXBp85CAjqr8YMgwGUivgKezadRW2SrIGuoIvt0v3UqO8qyfm4zIK7BIxN53wzwnJnlPbPQUoJSYelN3eqsCal6WnGhD2QOeLA1TqEUa1HIDKn2zbt7kB4vZ3f57HKutslbIRg_QFBLrUF1mCNpS5naBmdspvuP4rokzdd3U-PMLlXHfdm5Qcz3jBoH4PsnrZUBoyt1SEwV9Bqje_W1fsVE4FkU40XyohAxGJCZdPdiCeFypDPg3EEVbII4dw",
    },
  ];

  const [comments, setComments] = useState(initialComments);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const currentUserAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuAkiu6aacCR9fTEYQUPkhd8a0qiu0jWAvgHo68adIVPhkB0g7WldV-u9KaEI-gy-CdwLlg-jmKOSxcm5AhGFm6K7OTEMTgfO3byTzumlKWO_vBL9WtGkBmZyAdLwn3GvlNTHl_etyr-BcrpnIPhqm5kR7swbXtraSYwudtWk-rAFiKI6ZQlgQou211RkPTv1ogII7WdsnRGEsPRRjVrdevXjkm0nzba-7hnpW_iiIuirIlTk61ikxyFEXgHRr_oFe5MCcd2T_zeag";
  const fullDescription = `Join this comprehensive tutorial to build a stunning, modern UI from scratch using React and TailwindCSS. We'll cover project setup, component architecture, responsive design techniques, and best practices for accessibility and performance. By the end you'll have a reusable component library and a production-ready layout.`;

  return (
    <div className="relative flex w-full md:max-w-[70%] mx-auto flex-col bg-background-light dark:bg-background-dark font-display">
      {/* custom range styles for consistent thumb */}
      <style>{`
        .video-range { -webkit-appearance: none; appearance: none; width: 100%; height: 18px; background: transparent; }
        .video-range:focus { outline: none; }
        .video-range::-webkit-slider-runnable-track { height: 8px; background: transparent; }
        .video-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 9999px; background: #ffffff; border: 3px solid rgba(59,130,246,1); margin-top: -3px; box-shadow: 0 0 0 6px rgba(59,130,246,0.12); cursor: pointer; }
        .video-range::-moz-range-thumb { width: 14px; height: 14px; border-radius: 9999px; background: #ffffff; border: 3px solid rgba(59,130,246,1); box-shadow: 0 0 0 6px rgba(59,130,246,0.12); cursor: pointer; }
      `}</style>
      {/* Media Player */}
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          preload="metadata"
          className="w-full h-full object-cover"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
        />

        <button
          onClick={togglePlay}
          className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-black/40 text-white"
        >
          {isPlaying ? <Pause size={36} /> : <Play size={36} />}
        </button>

        {/* progress */}
        <div className="absolute inset-x-0 bottom-0 px-4 py-3">
          <div className="relative w-full">
            {/* base track */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-white/20" />
            {/* buffered */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-white/40"
              style={{ width: `${bufferedPercent}%` }}
            />
            {/* played */}
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-primary"
              style={{ width: `${progress}%` }}
            />

            {/* interactive range on top */}
            <input
              className="video-range absolute left-0 right-0 top-0 h-4"
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={handleSeekChange}
              onMouseDown={handleSeekMouseDown}
              onMouseUp={handleSeekMouseUp}
              onTouchStart={handleSeekMouseDown}
              onTouchEnd={handleSeekMouseUp}
            />
          </div>

          <div className="flex justify-between text-xs text-white mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          React & TailwindCSS Tutorial: Build a Modern UI
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          1.2M views • 2 weeks ago
        </p>

        {/* Actions */}
        <div className="grid grid-cols-4 gap-2">
          <ActionButton icon={ThumbsUp} label={likesCount >= 1000 ? `${Math.round(likesCount/1000)}K` : likesCount.toString()} onClick={handleToggleLike} active={liked} />
          <ActionButton icon={Share2} label={copied ? "Copied" : "Share"} onClick={handleShare} />
          <ActionButton icon={Download} label="Download" onClick={handleDownload} />
          <ActionButton icon={Bookmark} label={saved ? "Saved" : "Save"} onClick={handleSave} active={saved} />
        </div>

        <hr className="border-gray-200 dark:border-gray-700" />

        {/* Channel */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              className="h-10 w-10 rounded-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuByfierKdUwcYRScIi2K_ppDx-FWTQ4t1vjF3sVJpwrvM71RDRJYd9wAYn63Vs65R37oNpOsILty3nmKzTpEMFJ1CFQJFXaa38mBaqBAPFsTNc3_DGoMqsaSjnfxTwu98wE2rXruCytCTZMvu4q1mpcPj3zvRygQhSzS_HSjJ0_xGHeE2F1J8Jati8MjbbEoU6tlM5w8C1uDi9CJgnyhy4r_KST2vjGNSNrpTJY989pwRFZodgJh_bjN9Cg6AYDLZY1rq_IDUOxRg"
              alt="creator"
            />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                Content Creator
              </p>
              <p className="text-sm text-gray-500">2.1M subscribers</p>
            </div>
          </div>
          <button className="rounded-full bg-primary px-4 py-2 text-sm text-white">
            Subscribe
          </button>
        </div>

        {/* Description */}
        <div className="rounded-lg bg-gray-200/50 dark:bg-white/10 p-3">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {showFullDesc ? (
              <>
                {fullDescription} 
                <button
                  onClick={() => setShowFullDesc(false)}
                  className="ml-2 font-semibold text-gray-900 dark:text-white"
                >
                  less
                </button>
              </>
            ) : (
              <>
                {fullDescription.slice(0, 120)}... 
                <button
                  onClick={() => setShowFullDesc(true)}
                  className="ml-2 font-semibold text-gray-900 dark:text-white"
                >
                  more
                </button>
              </>
            )}
          </p>
        </div>

        <hr className="border-gray-200 dark:border-gray-700" />

        {/* Comments */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900 dark:text-white">
              Comments <span className="text-gray-500">125</span>
            </h2>
            <ChevronDown className="text-gray-500" size={18} />
          </div>

          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <img src={c.avatar} className="h-8 w-8 rounded-full" />
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {c.text}
              </p>
            </div>
          ))}

          <div className="flex gap-3 items-center">
            <img className="h-8 w-8 rounded-full" src={currentUserAvatar} />
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  const t = comment.trim();
                  if (!t) return;
                  const newC = { id: Date.now(), text: t, avatar: currentUserAvatar };
                  setComments((s) => [newC, ...s]);
                  setComment("");
                }
              }}
              placeholder="Add a comment..."
              className="flex-1 bg-transparent border-b border-gray-300 dark:border-gray-600 text-sm outline-none"
            />
            <button
              onClick={() => {
                const t = comment.trim();
                if (!t) return;
                const newC = { id: Date.now(), text: t, avatar: currentUserAvatar };
                setComments((s) => [newC, ...s]);
                setComment("");
              }}
              className="ml-3 rounded bg-primary px-3 py-1 text-sm text-white"
            >
              Post
            </button>
          </div>
        </div>

        <hr className="border-gray-200 dark:border-gray-700" />

        {/* Up Next */}
        <div className="flex flex-col gap-4 pb-8">
          <h2 className="font-bold text-gray-900 dark:text-white">Up Next</h2>

          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-2/5 aspect-video rounded-lg bg-gray-300 dark:bg-gray-700" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Related video title {i}
                </p>
                <p className="text-sm text-gray-500">Channel name</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
