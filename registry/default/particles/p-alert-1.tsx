import { Alert, AlertDescription, AlertTitle } from "@/registry/default/ui/alert";

export default function Particle() {
  return (
    <Alert variant="warning">
      <AlertTitle>Thermal warn</AlertTitle>
      <AlertDescription>Channel C approaching limit · 38°</AlertDescription>
    </Alert>
  );
}
