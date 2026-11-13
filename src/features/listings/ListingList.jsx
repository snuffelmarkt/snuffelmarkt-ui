function ListingList({ listings, onSelect }) {
  return listings.map((listing) => (
    <div key={listing.id} className="listing" onClick={() => onSelect(listing.id)}>
      <h4>{listing.title}</h4>
      <p>{listing.price}</p>
    </div>
  ));
}

export default ListingList;
