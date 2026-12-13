import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/cockpit/ui/table";

export default function Particle() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Channel</TableHead>
          <TableHead>Level</TableHead>
          <TableHead>State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>CH-A</TableCell>
          <TableCell>-12.4</TableCell>
          <TableCell>Lock</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>CH-B</TableCell>
          <TableCell>-8.1</TableCell>
          <TableCell>Idle</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>CH-C</TableCell>
          <TableCell>-3.2</TableCell>
          <TableCell>Warn</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
