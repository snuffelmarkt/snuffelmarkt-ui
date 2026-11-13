import ListingForm from "./ListingForm";

function ListingDetail({ listing, onUpdate, onDelete }) {
  return (
    <div>
      <h2>{listing.title}</h2>
      <p>{listing.description}</p>
      <p>{listing.price}</p>
      <ListingForm
        initialValues={{
          title: listing.title,
          description: listing.description,
          price: listing.price,
        }}
        onSubmit={onUpdate}
        submitLabel="Save"
      >
        <button type="button" onClick={onDelete}>
          Delete
        </button>
      </ListingForm>
    </div>
  );
}

export default ListingDetail;
