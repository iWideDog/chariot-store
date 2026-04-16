import {useEffect, useRef} from 'react';
import {useNavigate} from 'react-router';

interface InfiniteScrollObserverProps {
  pageUrl: string;
  hasPage: boolean;
  isLoading: boolean;
  // Passed through to navigate() so Hydrogen appends nodes instead of replacing them
  state: unknown;
}

export function InfiniteScrollObserver({
  pageUrl,
  hasPage,
  isLoading,
  state,
}: InfiniteScrollObserverProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!hasPage) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || isLoading) return;
      void navigate(pageUrl, {preventScrollReset: true, state});
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasPage, isLoading, pageUrl, navigate, state]);

  return (
    <div>
      <div ref={sentinelRef} aria-hidden="true" className="h-0 w-full" />
      {isLoading && (
        <div
          aria-label="Loading products"
          className="mx-auto my-6 h-8 w-8 animate-spin rounded-full border-4 border-chariot-muted border-t-chariot-cream"
          role="status"
        />
      )}
    </div>
  );
}
