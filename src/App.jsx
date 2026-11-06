import { useEffect, useState } from "react";
import "./App.css";

const ListingPage = function ({ listings, setSelected }) {
  async function getListing(id) {
    const data = await (await fetch(`http://localhost:8080/listings/${id}`)).json();
    setSelected(data);
  }

  return listings.map((listing) => (
    <div key={listing.id} onClick={() => getListing(listing.id)}>
      <h4>{listing.title}</h4>
      <p>{listing.price}</p>
    </div>
  ));
};

function AddListing({ listings, setListings }) {
  const [form, setForm] = useState({ title: "", description: "", price: "" });
  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:8080/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    });

    if (!res.ok) {
      console.error("Could not create listing:", res.status);
      return;
    }

    const newListing = await res.json();
    setListings([...listings, newListing]);
    clearForm(e);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function clearForm(e) {
    const cleared = {};
    for (const el of e.target.elements) {
      if (el.name) cleared[el.name] = "";
    }
    setForm(cleared);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange}></input>
        <input name="description" value={form.description} onChange={handleChange}></input>
        <input name="price" value={form.price} onChange={handleChange}></input>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

function EditListing({ selected, setSelected, listings, setListings }) {
  const [form, setForm] = useState({
    title: selected.title,
    description: selected.description,
    price: selected.price,
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch(`http://localhost:8080/listings/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    });

    if (!res.ok) {
      console.error("Could not update listing:", res.status);
      return;
    }

    const updated = await res.json();
    setListings(listings.map((l) => (l.id === updated.id ? updated : l)));
    setSelected(updated);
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
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange}></input>
      <input name="description" value={form.description} onChange={handleChange}></input>
      <input name="price" value={form.price} onChange={handleChange}></input>
      <button type="submit">Save</button>
      <button type="button" onClick={handleDelete}>Delete</button>
    </form>
  );
}

function App() {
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

  return (
    <>
      {selected && (
        <div>
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          <p>{selected.price}</p>
          <EditListing
            key={selected.id}
            selected={selected}
            setSelected={setSelected}
            listings={listings}
            setListings={setListings}
          />
        </div>
      )}
      <ListingPage listings={listings} setSelected={setSelected} />
      <AddListing listings={listings} setListings={setListings} />
    </>
  );
}

export default App;
