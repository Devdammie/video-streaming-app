import { useFormik } from "formik";
import { useCallback } from "react";
import * as Yup from "yup";
import FormTopBar from "../components/FormTopBar";
import Dropzone from "../components/Dropzone";
import TextField from "../components/TextField";
import TextArea from "../components/Textarea";
import SelectField from "../components/Select";
import ThumbnailSelector from "../components/ThumbnailSelector";
import VideoUploadFooter from "../components/VideoUploadFooter";

const validationSchema = Yup.object({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title is too long")
    .required("Title is required"),

  description: Yup.string()
    .min(10, "Description is too short")
    .max(2000, "Description is too long")
    .required("Description is required"),

  category: Yup.string()
    .oneOf(["education", "entertainment", "technology", "lifestyle"])
    .required("Category is required"),

  video: Yup.mixed().required("Video file is required"),
});


export default function VideoUpload() {
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      category: "",
      video: null,
      thumbnail: null,
    },
    validationSchema,
    onSubmit: async function (values) {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("category", values.category);
      if (values.video) formData.append("video", values.video);
      if (values.thumbnail) formData.append("thumbnail", values.thumbnail);


    },
  });

  const { setFieldValue } = formik;
  const handleThumbnailChange = useCallback(
    (file) => {
      setFieldValue("thumbnail", file);
    },
    [setFieldValue]
  );

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display md:max-w-[70%] mx-auto">
      <FormTopBar />

      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col p-4 pb-32"
      >
        <Dropzone formik={formik} />

        <div className="mt-8 flex flex-col gap-6">
          <TextField
            label="Title"
            name="title"
            placeholder="Enter video title"
            formik={formik}
          />

          <TextArea
            label="Description"
            name="description"
            placeholder="Tell viewers about your video"
            formik={formik}
          />

          <SelectField
            label="Category"
            name="category"
            formik={formik}
          />

          <ThumbnailSelector onChange={handleThumbnailChange} />
        </div>

        <VideoUploadFooter />
      </form>
    </div>
  );
}
