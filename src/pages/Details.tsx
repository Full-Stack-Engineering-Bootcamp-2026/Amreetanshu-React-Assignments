import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";

export default function Detail() {
  const { id } = useParams();

  return (
    <Card className="p-6">
      <h1 className="text-xl font-bold">Product Detail</h1>
      <p>Product ID: {id}</p>
    </Card>
  );
}