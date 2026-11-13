import { Card, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";

function ListingList({ listings, onSelect }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <Card
          key={listing.id}
          className="listing cursor-pointer transition-colors hover:bg-muted"
          onClick={() => onSelect(listing.id)}
        >
          <CardHeader>
            <CardTitle>{listing.title}</CardTitle>
            <CardDescription>€{Number(listing.price).toFixed(2)}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

export default ListingList;
