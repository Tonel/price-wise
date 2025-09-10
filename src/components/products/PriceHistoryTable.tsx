import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PriceRecord } from "@/lib/types";

type PriceHistoryTableProps = {
  data: PriceRecord[];
};

export default function PriceHistoryTable({ data }: PriceHistoryTableProps) {
    const sortedHistory = [...data].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">All Price Records</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[200px]">Date</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedHistory.map((record, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">
                                {new Date(record.timestamp).toLocaleString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </TableCell>
                            <TableCell className="text-right">${record.price.toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  )
}
