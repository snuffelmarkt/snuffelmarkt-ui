import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import ListingList from "./ListingList";
import ListingDetail from "./ListingDetail";
import ListingForm from "./ListingForm";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";

function ListingsPage() {
  const [listings, setListings] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`${API_URL}/listings`);
      const data = await res.json();
      setListings(data);
    }
    fetchData();
  }, []);

  async function handleSelect(id) {
    const data = await (await fetch(`${API_URL}/listings/${id}`)).json();
    setSelected(data);
  }

  async function handleCreate(values) {
    const res = await fetch(`${API_URL}/listings`, {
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
    const res = await fetch(`${API_URL}/listings/${selected.id}`, {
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
    const res = await fetch(`${API_URL}/listings/${selected.id}`, {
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
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <h1 className="text-3xl font-bold">Snuffelmarkt</h1>
      {selected && (
        <ListingDetail
          key={selected.id}
          listing={selected}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Listings</h2>
        <ListingList listings={listings} onSelect={handleSelect} />
      </section>
      <Card>
        <CardHeader>
          <CardTitle>New listing</CardTitle>
        </CardHeader>
        <CardContent>
          <ListingForm onSubmit={handleCreate} submitLabel="Submit" resetOnSuccess />
        </CardContent>
      </Card>
    </main>
  );
}

export default ListingsPage;
