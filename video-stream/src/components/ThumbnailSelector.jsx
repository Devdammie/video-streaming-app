import { useRef, useState, useEffect } from "react";

function ThumbnailSelector({ onChange }) {
  const [mode, setMode] = useState("auto");
  const [fileName, setFileName] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  function handleSelectAuto() {
    setMode("auto");
    // switching to auto should clear any uploaded file selection
    if (filePreview) {
      try {
        URL.revokeObjectURL(filePreview);
      } catch (e) { console.log(e)}
    }
    setFile(null);
    setFileName(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
    if (onChange) onChange(null);
  }

  function handleSelectUpload() {
    setMode("upload");
    // open file picker immediately when switching to upload
    if (fileInputRef.current) fileInputRef.current.click();
  }

  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    // revoke previous preview if present
    if (filePreview) {
      try {
        URL.revokeObjectURL(filePreview);
      } catch (err) {
        console.log(err);
      }
    }
    setFileName(f.name);
    // generate preview URL
    let url = null;
    try {
      url = URL.createObjectURL(f);
    } catch {
      url = null;
    }
    setFilePreview(url);
    setFile(f);
  }

  function handleChangeFile() {
    if (fileInputRef.current) fileInputRef.current.click();
  }

  function handleRemoveFile() {
    if (filePreview) {
      try {
        URL.revokeObjectURL(filePreview);
      } catch (e) {
        console.log(e)
      }
    }
    setFile(null);
    setFileName(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
    if (onChange) onChange(null);
  }

  // notify parent when file changes
  useEffect(() => {
    if (onChange) onChange(file || null);
  }, [file, onChange]);

  // cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (filePreview) {
        try {
          URL.revokeObjectURL(filePreview);
        } catch (e) {
          console.log(e)
        }
      }
    };
  }, [filePreview]);

  return (
    <div>
      <p className="pb-2 text-base font-medium text-zinc-900 dark:text-white">
        Thumbnail
      </p>
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 p-1">
        <button
          type="button"
          onClick={handleSelectAuto}
          className={`rounded-md py-2 text-sm font-bold ${
            mode === "auto"
              ? "bg-[blue] text-white"
              : "text-zinc-900 dark:text-white"
          }`}
        >
          Auto-Generate
        </button>
        <button
          type="button"
          onClick={handleSelectUpload}
          className={`rounded-md py-2 text-sm font-bold ${
            mode === "upload"
              ? "bg-[blue] text-white"
              : "text-zinc-900 dark:text-white"
          }`}
        >
          Upload Custom
        </button>
      </div>

      {/* Hidden file input for upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload custom thumbnail"
      />

      {/* Show filename / preview and change option only when upload mode is selected */}
      {mode === "upload" && (
        <div className="mt-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            {fileName ? (
              <div className="flex items-center gap-3">
                {filePreview && (
                  <img
                    src={filePreview}
                    alt="selected thumbnail"
                    className="w-16 h-9 object-cover rounded"
                  />
                )}
                <div className="truncate text-sm text-zinc-800 dark:text-zinc-200">
                  {fileName}
                </div>
              </div>
            ) : (
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                No file selected
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleChangeFile}
              className="rounded-md border border-zinc-300 px-3 py-1 text-sm text-zinc-800 dark:text-zinc-200"
            >
              {fileName ? "Change" : "Upload"}
            </button>
            {fileName && (
              <button
                type="button"
                onClick={handleRemoveFile}
                className="rounded-md px-2 py-1 text-sm text-zinc-600 dark:text-zinc-400"
                aria-label="Remove selected thumbnail"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ThumbnailSelector;