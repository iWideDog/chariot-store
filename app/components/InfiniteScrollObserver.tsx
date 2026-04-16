import {useEffect, useRef} from 'react';
import {useNavigate} from 'react-router';

interface InfiniteScrollObserverProps {
  nextPageUrl: string;
  hasNextPage: boolean;
  isLoading: boolean;
  // Passed through to navigate() so Hydrogen appends nodes instead of replacing them
  state: unknown;
}

export function InfiniteScrollObserver({
  nextPageUrl,
  hasNextPage,
  isLoading,
  state,
}: InfiniteScrollObserverProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!hasNextPage) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || isLoading) return;
      void navigate(nextPageUrl, {preventScrollReset: true, state});
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isLoading, nextPageUrl, navigate, state]);

  return (
    <div>
      <div ref={sentinelRef} aria-hidden="true" className="h-0 w-full" />
      {isLoading && (
        <div
          aria-label="Loading more products"
          className="mx-auto mt-6 h-8 w-8 animate-spin rounded-full border-4 border-chariot-muted border-t-chariot-cream"
          role="status"
        />
      )}
    </div>
  );
}
