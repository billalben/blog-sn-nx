export default function Loading() {
  return (
    <div className="my-6 grid gap-5 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="ring-foreground/10 animate-pulse overflow-hidden rounded-xl ring-1"
        >
          <div className="bg-muted h-50 w-full" />
          <div className="space-y-3 p-4">
            <div className="bg-muted h-4 w-3/4 rounded" />
            <div className="bg-muted h-4 w-full rounded" />
            <div className="bg-muted h-4 w-1/2 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
