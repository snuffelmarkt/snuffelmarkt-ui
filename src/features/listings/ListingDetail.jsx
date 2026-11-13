import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import ListingForm from "./ListingForm";

function ListingDetail({ listing, onUpdate, onDelete }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{listing.title}</CardTitle>
        <CardDescription>€{Number(listing.price).toFixed(2)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <p>{listing.description}</p>
        <ListingForm
          initialValues={{
            title: listing.title,
            description: listing.description,
            price: listing.price,
          }}
          onSubmit={onUpdate}
          submitLabel="Save"
        >
          <Button type="button" variant="destructive" onClick={onDelete}>
            Delete
          </Button>
        </ListingForm>
      </CardContent>
    </Card>
  );
}

export default ListingDetail;
