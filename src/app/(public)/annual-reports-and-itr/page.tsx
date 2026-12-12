
import { Button } from '@/components/ui/button';
import { DownloadSimpleIcon as Download, FilePdfIcon } from '@phosphor-icons/react/ssr';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getAnnualReports, getIncomeTaxReturns } from '@/lib/pdf-drive';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export const dynamic = 'force-dynamic';

function TableSkeleton() {
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-xs">
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    </div>
  );
}

function ReportTable({ reports }: { reports: { id: string; year: string; downloadLink: string }[] }) {
  return (
    <div className="reveal overflow-hidden rounded-2xl border bg-card shadow-xs">
      <Table>
        <TableHeader className="bg-secondary/60">
          <TableRow>
            <TableHead className="w-[200px] pl-5 text-xs uppercase tracking-wider">Year</TableHead>
            <TableHead className="pr-5 text-right text-xs uppercase tracking-wider">Download</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id} className="group hover:bg-primary/5">
              <TableCell className="pl-5">
                <span className="flex items-center gap-3">
                  <FilePdfIcon weight="duotone" aria-hidden className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" />
                  <span className="font-headline text-base font-bold tabular-nums">{report.year}</span>
                </span>
              </TableCell>
              <TableCell className="pr-5 text-right">
                <Button asChild size="sm" variant="outline" className="border-primary/30 text-primary group-hover:border-primary">
                  <a href={report.downloadLink} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card p-8 text-center shadow-xs">
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}

async function AnnualReportsTable() {
  const reports = await getAnnualReports();

  if (reports.length === 0) return <EmptyNote>No annual reports available at the moment.</EmptyNote>;
  return <ReportTable reports={reports} />;
}

async function ITRTable() {
  const reports = await getIncomeTaxReturns();

  if (reports.length === 0) return <EmptyNote>No income tax returns available at the moment.</EmptyNote>;
  return <ReportTable reports={reports} />;
}

export default function AnnualReportsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary md:text-4xl">Annual Reports & ITR</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Access our Annual Reports and Income Tax Returns.
          </p>
        </div>

        {/* Annual Reports Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-primary">Annual Reports</h2>
          <Suspense fallback={<TableSkeleton />}>
            <AnnualReportsTable />
          </Suspense>
        </section>

        {/* Income Tax Returns Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-primary">Income Tax Returns</h2>
          <Suspense fallback={<TableSkeleton />}>
            <ITRTable />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
