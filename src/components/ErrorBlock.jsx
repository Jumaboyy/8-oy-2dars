import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ErrorBlock({ message }) {
  return (
    <Alert variant="destructive">
      <AlertTitle>Xatolik!</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
