import { useId, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

const EMPTY_LISTING = { title: "", description: "", price: "" };

function ListingForm({
  initialValues = EMPTY_LISTING,
  onSubmit,
  submitLabel,
  resetOnSuccess = false,
  children,
}) {
  const [form, setForm] = useState(initialValues);
  const id = useId();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onSubmit({ ...form, price: Number(form.price) });
    if (ok && resetOnSuccess) setForm(initialValues);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`${id}-title`}>Title</Label>
        <Input id={`${id}-title`} name="title" value={form.title} onChange={handleChange} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-description`}>Description</Label>
        <Textarea
          id={`${id}-description`}
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-price`}>Price (€)</Label>
        <Input
          id={`${id}-price`}
          name="price"
          type="number"
          step="0.01"
          min="0.01"
          value={form.price}
          onChange={handleChange}
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit">{submitLabel}</Button>
        {children}
      </div>
    </form>
  );
}

export default ListingForm;
