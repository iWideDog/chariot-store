import {Suspense} from 'react';
import {Await, NavLink, useAsyncValue} from 'react-router';
import {useOptimisticCart} from '@shopify/hydrogen';
import type {HeaderQuery, CartApiQueryFragment} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';

interface HeaderProps {
  header: HeaderQuery;
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

type Viewport = 'desktop' | 'mobile';

const NAV_ITEM_CLASS =
  'font-martian text-base font-medium tracking-[-0.125em] uppercase text-chariot-cream no-underline cursor-pointer transition-opacity duration-150 ease hover:opacity-65 [&.active]:font-bold';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu} = header;
  return (
    <header className="flex items-center bg-transparent fixed top-0 left-0 right-0 z-50 py-5 px-9">
      {/* Desktop nav */}
      <nav className="hidden items-center gap-9 min-[45em]:flex" role="navigation">
        {/* HOME is always first */}
        <NavLink prefetch="intent" to="/" end className={NAV_ITEM_CLASS}>
          HOME
        </NavLink>
        <HeaderMenuDesktop
          menu={menu}
          primaryDomainUrl={header.shop.primaryDomain.url}
          publicStoreDomain={publicStoreDomain}
        />
      </nav>

      {/* Right side: cart */}
      <div className="flex items-center gap-4 ml-auto [&>*]:min-w-fit">
        <HeaderMenuMobileToggle />
        <CartToggle cart={cart} />
      </div>
    </header>
  );
}

function HeaderMenuDesktop({
  menu,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: string;
  publicStoreDomain: string;
}) {
  return (
    <>
      {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
        if (!item.url) return null;
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        return (
          <NavLink
            key={item.id}
            to={url}
            prefetch="intent"
            className={NAV_ITEM_CLASS}
          >
            {item.title.toUpperCase()}
          </NavLink>
        );
      })}
    </>
  );
}

export function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const {close} = useAside();
  return (
    <nav className="flex flex-col gap-4" role="navigation">
      <NavLink end onClick={close} prefetch="intent" to="/">
        HOME
      </NavLink>
      {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
        if (!item.url) return null;
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        return (
          <NavLink
            className="cursor-pointer"
            end
            key={item.id}
            onClick={close}
            prefetch="intent"
            to={url}
          >
            {item.title.toUpperCase()}
          </NavLink>
        );
      })}
    </nav>
  );
}

function HeaderMenuMobileToggle() {
  const {open} = useAside();
  return (
    <button
      className="border-0 bg-inherit text-[inherit] min-[48em]:hidden [&>*]:m-0"
      onClick={() => open('mobile')}
    >
      <span className={NAV_ITEM_CLASS}>☰</span>
    </button>
  );
}

function CartBadge({count, checkoutUrl}: {count: number; checkoutUrl?: string}) {
  // const {open} = useAside();
  // const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <a
      href={checkoutUrl ?? '/cart'}
      className={NAV_ITEM_CLASS}
      // onClick={(e) => {
      //   e.preventDefault();
      //   open('cart');
      //   publish('cart_viewed', {
      //     cart,
      //     prevCart,
      //     shop,
      //     url: window.location.href || '',
      //   } as CartViewPayload);
      // }}
    >
      CART [{count}]
    </a>
  );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={0} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} checkoutUrl={cart?.checkoutUrl} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/199655587896',
  items: [
    {
      id: 'gid://shopify/MenuItem/461609500728',
      resourceId: null,
      tags: [],
      title: 'Shop',
      type: 'HTTP',
      url: '/collections',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609533496',
      resourceId: null,
      tags: [],
      title: 'Lookbook',
      type: 'HTTP',
      url: '/lookbook',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461609599032',
      resourceId: 'gid://shopify/Page/92591030328',
      tags: [],
      title: 'About',
      type: 'PAGE',
      url: '/pages/about',
      items: [],
    },
  ],
};
