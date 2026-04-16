import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react';

type AsideType = 'search' | 'cart' | 'mobile' | 'closed';
type AsideContextValue = {
  type: AsideType;
  open: (mode: AsideType) => void;
  close: () => void;
};

/**
 * A side bar component with Overlay
 * @example
 * ```jsx
 * <Aside type="search" heading="SEARCH">
 *  <input type="search" />
 *  ...
 * </Aside>
 * ```
 */
export function Aside({
  children,
  heading,
  type,
}: {
  children?: React.ReactNode;
  type: AsideType;
  heading: React.ReactNode;
}) {
  const {type: activeType, close} = useAside();
  const expanded = type === activeType;
  const id = useId();

  useEffect(() => {
    const abortController = new AbortController();
    if (expanded) {
      document.addEventListener(
        'keydown',
        function handler(event: KeyboardEvent) {
          if (event.key === 'Escape') {
            close();
          }
        },
        {signal: abortController.signal},
      );
    }
    return () => abortController.abort();
  }, [close, expanded]);

  useEffect(() => {
    document.documentElement.style.overflow = expanded ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [expanded]);

  return (
    <div
      aria-modal
      className={`fixed inset-0 z-10 bg-black/20 transition-opacity duration-[400ms] ${
        expanded
          ? 'opacity-100 pointer-events-auto visible'
          : 'opacity-0 pointer-events-none invisible'
      }`}
      role="dialog"
      aria-labelledby={id}
    >
      <button
        className="absolute inset-y-0 left-0 bg-transparent border-0 text-transparent cursor-pointer w-[calc(100%-var(--aside-width))]"
        onClick={close}
      />
      <aside
        className={`bg-white shadow-[0_0_50px_rgba(0,0,0,0.3)] h-screen w-[min(var(--aside-width),100vw)] fixed right-[calc(-1*var(--aside-width))] top-0 transition-transform duration-200 ease-in-out [&_p]:mb-1 [&_p:last-child]:mb-0 [&_li]:mb-0.5${
          expanded ? ' -translate-x-[var(--aside-width)]' : ''
        }`}
      >
        <header className="flex items-center border-b border-black h-16 justify-between px-5">
          <h3 id={id} className="m-0">
            {heading}
          </h3>
          <button
            className="border-0 bg-inherit text-[inherit] h-6 leading-6 font-bold opacity-80 no-underline transition-all duration-200 w-5 hover:opacity-100 hover:underline cursor-pointer"
            onClick={close}
            aria-label="Close"
          >
            &times;
          </button>
        </header>
        <main className="m-4">{children}</main>
      </aside>
    </div>
  );
}

const AsideContext = createContext<AsideContextValue | null>(null);

Aside.Provider = function AsideProvider({children}: {children: ReactNode}) {
  const [type, setType] = useState<AsideType>('closed');

  return (
    <AsideContext.Provider
      value={{
        type,
        open: setType,
        close: () => setType('closed'),
      }}
    >
      {children}
    </AsideContext.Provider>
  );
};

export function useAside() {
  const aside = useContext(AsideContext);
  if (!aside) {
    throw new Error('useAside must be used within an AsideProvider');
  }
  return aside;
}
