
import { Upload } from "lucide-react";
function Dropzone({ formik }) {
  return (
    <label className="flex cursor-pointer flex-col items-center gap-6 rounded-lg border-2 border-dashed border-zinc-700 dark:border-zinc-600 px-6 py-14 text-center">
      <input
        type="file"
        accept="video/mp4,video/quicktime"
        className="hidden"
        onChange={(e) =>
          formik.setFieldValue("video", e.currentTarget.files[0])
        }
      />

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
        <Upload className="text-white" size={28} />
      </div>

      <div>
        <p className="text-lg font-bold text-zinc-900 dark:text-white">
          {formik.values.video
            ? formik.values.video.name
            : "Tap to select video"}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Max file size: 2GB. MP4, MOV
        </p>
      </div>

      {formik.touched.video && formik.errors.video && (
        <p className="text-sm text-red-500">{formik.errors.video}</p>
      )}
    </label>
  );
}
export default Dropzone