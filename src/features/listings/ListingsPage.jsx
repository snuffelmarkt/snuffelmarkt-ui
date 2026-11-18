import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import ListingList from "./ListingList";
import ListingDetail from "./ListingDetail";
import ListingForm from "./ListingForm";
import API from "../../lib/api";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080/api";
const api = new API(API_URL);
function ListingsPage() {
  const [listings, setListings] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await api.get("/listings");
      if (!data) return;
      setListings(data);
    }
    fetchData();
  }, []);

  async function handleSelect(id) {
    const data = await api.get(`/listings/${id}`);
    if (!data) return;
    setSelected(data);
  }

  async function handleCreate(values) {
    const newListing = await api.post("/listings", values);
    setListings([...listings, newListing]);
    return true;
  }

  async function handleUpdate(values) {
    const updated = await api.put(`/listings/${selected.id}`, values);
    if (!updated) return false;

    setListings(listings.map((l) => (l.id === updated.id ? updated : l)));
    setSelected(updated);
    return true;
  }

  async function handleDelete() {
    const deleted = await api.delete(`/listings/${selected.id}`);
    if (!deleted) return;

    setListings(listings.filter((l) => l.id !== selected.id));
    setSelected(null);
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <h1 className="text-3xl font-bold">Snuffelmarkt</h1>
      {selected && (
        <ListingDetail key={selected.id} listing={selected} onUpdate={handleUpdate} onDelete={handleDelete} />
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
