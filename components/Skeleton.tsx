export function ProductCardSkeleton() {
  return (
    <div>
      <div className="skeleton rounded-2xl aspect-3/4 mb-4" />
      <div className="space-y-2.5 px-0.5">
        <div className="skeleton h-4 rounded-lg w-3/4" />
        <div className="flex gap-2">
          <div className="skeleton h-5 rounded-lg w-20" />
          <div className="skeleton h-4 rounded-lg w-14" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
