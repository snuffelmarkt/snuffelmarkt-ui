import { useEffect, useState } from "react";
import "./App.css";

const listingsArr = [
  { title: "fiets", description: "goede fiets", price: 50.0 },
  { title: "keyboard", description: "music instrument", price: 30.0 },
  { title: "candle", description: "half used candle", price: 10.0 },
];

function ListingPage({ listings }) {
  const updatedListings = listings.map((listing) => {
    return (
      <div key={listing.title}>
        <h4>{listing.title}</h4>
        <p>{listing.description}</p>
        <p>{listing.price}</p>
      </div>
    );
  });

  return updatedListings;
}

function AddListing({ listings, setListings }) {
  const [form, setForm] = useState({ title: "", description: "", price: "" });
  function handleSubmit(e) {
    e.preventDefault();
    setListings([...listings, form]);
    console.log(e);
    console.log(form);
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

function App() {
  const [listings, setListings] = useState(listingsArr);

  return (
    <>
      <ListingPage listings={listings} />
      <AddListing listings={listings} setListings={setListings} />
    </>
  );
}

export default App;
