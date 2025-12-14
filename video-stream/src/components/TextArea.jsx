function TextArea({ label, name, placeholder, formik }) {
  const error = formik.touched[name] && formik.errors[name];

  return (
    <label className="flex flex-col">
      <p className="pb-2 text-base font-medium text-zinc-900 dark:text-white">
        {label}
      </p>
      <textarea
        name={name}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
        className={`min-h-36 rounded-lg border bg-zinc-200 dark:bg-zinc-800 p-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/50 ${
          error ? "border-red-500" : "border-zinc-700 dark:border-zinc-600"
        }`}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </label>
  );
}

export default TextArea;