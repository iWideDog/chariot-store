import type {Route} from './+types/shop';
import {useLoaderData, redirect} from 'react-router';
import {/* getPaginationVariables, */ Image, Money} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {ProductItem} from '~/components/ProductItem';
import type {CollectionItemFragment} from 'storefrontapi.generated';

export const meta: Route.MetaFunction = () => {
  return [{title: `Hydrogen | Products`}];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

// TODO: Remove MOCK_PRODUCTS_CONNECTION when switching to real Shopify API (brigadeus_products.csv)
const MOCK_PRODUCTS_CONNECTION = {
  nodes: [
    {
      id: 'gid://shopify/Product/1',
      handle: 'race-horse-cycling-jacket',
      title: 'Race Horse Cycling Jacket',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-1',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0017_Layer_43_716b1544-f792-4cd5-988a-6f9bb8734531.jpg?v=1775171452',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '248.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '248.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/2',
      handle: 'race-horse-cycling-jacket-brown',
      title: 'Race Horse Cycling Jacket (Brown)',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-2',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0021_Layer_40_210dd584-c166-43a3-bc02-5ce958607694.jpg?v=1775171427',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '248.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '248.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/3',
      handle: 'theo-soccer-jersey',
      title: 'Theo Soccer Jersey',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-3',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0009_Layer52.jpg?v=1772555217',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '112.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '112.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/4',
      handle: 'wize-knit-shirt-warm',
      title: 'Wize Knit Shirt (Warm)',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-4',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0040_Layer20.jpg?v=1772555186',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '128.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '128.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/5',
      handle: 'wize-knit-shirt',
      title: 'Wize Knit Shirt',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-5',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0038_Layer22.jpg?v=1772555149',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '128.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '128.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/6',
      handle: 'double-knee-denim-carpenter-pants',
      title: 'Double Knee Denim Carpenter Pants',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-6',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0026_Layer35.jpg?v=1772555245',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '168.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '168.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/7',
      handle: 'core-logo-warm-up-track-pants',
      title: 'Core Logo Warm Up Track Pants',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-7',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0024_Layer37.jpg?v=1772555287',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '128.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '128.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/8',
      handle: 'core-logo-warm-up-track-pants-green',
      title: 'Core Logo Warm Up Track Pants (Green)',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-8',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0024_Green_pants_copy.jpg?v=1772597840',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '128.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '128.00', currencyCode: 'USD'},
      },
    },
    {
      id: 'gid://shopify/Product/9',
      handle: 'simple-logo-t-shirt-1',
      title: 'Simple Logo T-Shirt',
      vendor: 'Brigade',
      featuredImage: {
        id: 'img-9',
        altText: null,
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/simple_logo_tee.jpg?v=1772590142',
        width: 1066,
        height: 1066,
      },
      priceRange: {
        minVariantPrice: {amount: '48.00', currencyCode: 'USD'},
        maxVariantPrice: {amount: '48.00', currencyCode: 'USD'},
      },
    },
    // {
    //   id: 'gid://shopify/Product/10',
    //   handle: 'ron-del-brigade-t-shirt',
    //   title: 'Ron Del Brigade T-Shirt',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-10',
    //     altText: null,
    //     url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/ron_tee.jpg?v=1772590142',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/11',
    //   handle: 'shadow-plaid-pillbox-hat',
    //   title: 'Shadow Plaid Pillbox Hat',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-11',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/Brigade_SS26_Product_Shots_0015_Layer_62.jpg?v=1772655614&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '54.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '54.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/12',
    //   handle: 'pronto-llegra-trucker-hat-blue',
    //   title: 'Pronto Llegara Trucker Hat (Blue)',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-12',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0001_Layer17.jpg?v=1775166217&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/13',
    //   handle: 'pronto-llegra-trucker-hat',
    //   title: 'Pronto Llegara Trucker Hat',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-13',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0003_Layer15.jpg?v=1775166269&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/14',
    //   handle: 'pronto-llegra-trucker-hat-camo',
    //   title: 'Pronto Llegara Trucker Hat (Camo)',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-14',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0004_Layer14.jpg?v=1775166300&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '48.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/15',
    //   handle: 'zion-jacket-copy',
    //   title: 'Leopard Safari Jacket',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-15',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0007_Layer54.jpg?v=1772554654&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '260.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '260.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/16',
    //   handle: 'wide-cargo-shorts-copy',
    //   title: 'Safari Wide Cargo Shorts',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-16',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0013_Layer48.jpg?v=1772554687&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '140.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '140.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/17',
    //   handle: 'lares-flag-sweater',
    //   title: 'Lares Flag Sweater',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-17',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0042_Layer18.jpg?v=1772554728&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '168.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '168.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/18',
    //   handle: 'pronto-llegra-vegan-leather-vest',
    //   title: 'Pronto Llegara Leather Vest',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-18',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0058_Layer2.jpg?v=1772554770&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '184.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '184.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/19',
    //   handle: 'pronto-llegra-vegan-leather-vest-1',
    //   title: 'Pronto Llegara Leather Vest (Alt)',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-19',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0055_Layer5.jpg?v=1772554830&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '184.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '184.00', currencyCode: 'USD'},
    //   },
    // },
    // {
    //   id: 'gid://shopify/Product/20',
    //   handle: 'brigade-standard-issue-cargo-pants',
    //   title: 'Standard Issue Cargo Pants',
    //   vendor: 'Brigade',
    //   featuredImage: {
    //     id: 'img-20',
    //     altText: null,
    //     url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0030_Layer31.jpg?v=1772554888&width=1066',
    //     width: 1066,
    //     height: 1066,
    //   },
    //   priceRange: {
    //     minVariantPrice: {amount: '168.00', currencyCode: 'USD'},
    //     maxVariantPrice: {amount: '168.00', currencyCode: 'USD'},
    //   },
    // },
  ] as unknown as CollectionItemFragment[],
  pageInfo: {
    hasPreviousPage: false,
    hasNextPage: false,
    startCursor: null as string | null,
    endCursor: null as string | null,
  },
};

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, request}: Route.LoaderArgs) {
  // TODO: Re-enable when switching from mock data to real Shopify API
  // const {storefront} = context;
  // const paginationVariables = getPaginationVariables(request, {
  //   pageBy: 64,
  // });
  // const [{products}] = await Promise.all([
  //   storefront.query(CATALOG_QUERY, {
  //     variables: {...paginationVariables},
  //   }),
  //   // Add other queries here, so that they are loaded in parallel
  // ]);
  // return {products};

  return {products: MOCK_PRODUCTS_CONNECTION};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Collection() {
  const {products} = useLoaderData<typeof loader>();

  return (
    <div className="collection">
      <PaginatedResourceSection<CollectionItemFragment>
        connection={products}
        resourcesClassName="m-4 grid grid-cols-[repeat(auto-fit,minmax(var(--grid-item-width),1fr))] gap-x-4 gap-y-6 mt-20 mb-2"
      >
        {({node: product, index}) => (
          <ProductItem
            key={product.id}
            product={product}
            loading={index < 8 ? 'eager' : 'lazy'}
          />
        )}
      </PaginatedResourceSection>
    </div>
  );
}

const COLLECTION_ITEM_FRAGMENT = `#graphql
  fragment MoneyCollectionItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment CollectionItem on Product {
    id
    handle
    title
    vendor
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyCollectionItem
      }
      maxVariantPrice {
        ...MoneyCollectionItem
      }
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/latest/objects/product
const CATALOG_QUERY = `#graphql
  query Catalog(
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    products(first: $first, last: $last, before: $startCursor, after: $endCursor) {
      nodes {
        ...CollectionItem
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
  ${COLLECTION_ITEM_FRAGMENT}
` as const;
