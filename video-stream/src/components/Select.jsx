function SelectField({ label, name, formik }) {
  const error = formik.touched[name] && formik.errors[name];

  return (
    <label className="flex flex-col">
      <p className="pb-2 text-base font-medium text-zinc-900 dark:text-white">
        {label}
      </p>
      <select
        name={name}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className={`h-14 rounded-lg border bg-zinc-200 dark:bg-zinc-800 p-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/50 ${
          error ? "border-red-500" : "border-zinc-700 dark:border-zinc-600"
        }`}
      >
        <option value="">Select a category</option>
        <option value="education">Education</option>
        <option value="entertainment">Entertainment</option>
        <option value="technology">Technology</option>
        <option value="lifestyle">Lifestyle</option>
      </select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </label>
  );
}
export default SelectField;