import Header from '@/components/common/Header';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 border rounded-lg">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <div className="flex flex-col justify-center space-y-4">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-4/5" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-32" />
                  <Skeleton className="h-6 w-24" />
                </div>
                <Skeleton className="h-10 w-40" />
              </div>
            </div>
            <Skeleton className="h-80 w-full" />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </main>
    </div>
  );
}
