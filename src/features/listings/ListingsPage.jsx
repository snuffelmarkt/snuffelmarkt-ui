import { useEffect, useState } from "react";
import ListingList from "./ListingList";
import ListingDetail from "./ListingDetail";
import ListingForm from "./ListingForm";

function ListingsPage() {
  const [listings, setListings] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("http://localhost:8080/listings");
      const data = await res.json();
      setListings(data);
    }
    fetchData();
  }, []);

  async function handleSelect(id) {
    const data = await (await fetch(`http://localhost:8080/listings/${id}`)).json();
    setSelected(data);
  }

  async function handleCreate(values) {
    const res = await fetch("http://localhost:8080/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      console.error("Could not create listing:", res.status);
      return false;
    }

    const newListing = await res.json();
    setListings([...listings, newListing]);
    return true;
  }

  async function handleUpdate(values) {
    const res = await fetch(`http://localhost:8080/listings/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      console.error("Could not update listing:", res.status);
      return false;
    }

    const updated = await res.json();
    setListings(listings.map((l) => (l.id === updated.id ? updated : l)));
    setSelected(updated);
    return true;
  }

  async function handleDelete() {
    const res = await fetch(`http://localhost:8080/listings/${selected.id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      console.error("Could not delete listing:", res.status);
      return;
    }

    setListings(listings.filter((l) => l.id !== selected.id));
    setSelected(null);
  }

  return (
    <>
      <p className="text-3xl font-bold">hi</p>
      {selected && (
        <ListingDetail
          key={selected.id}
          listing={selected}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
      <ListingList listings={listings} onSelect={handleSelect} />
      <ListingForm onSubmit={handleCreate} submitLabel="Submit" resetOnSuccess />
    </>
  );
}

export default ListingsPage;
