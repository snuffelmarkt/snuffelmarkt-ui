import { useState } from "react";

const EMPTY_LISTING = { title: "", description: "", price: "" };

function ListingForm({
  initialValues = EMPTY_LISTING,
  onSubmit,
  submitLabel,
  resetOnSuccess = false,
  children,
}) {
  const [form, setForm] = useState(initialValues);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onSubmit({ ...form, price: Number(form.price) });
    if (ok && resetOnSuccess) setForm(initialValues);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange}></input>
      <input name="description" value={form.description} onChange={handleChange}></input>
      <input name="price" value={form.price} onChange={handleChange}></input>
      <button type="submit">{submitLabel}</button>
      {children}
    </form>
  );
}

export default ListingForm;
