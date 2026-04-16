import {redirect, useLoaderData} from 'react-router';
import type {Route} from './+types/products.$handle';
import {
  // getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
// import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import type {ProductFragment} from 'storefrontapi.generated';

export const meta: Route.MetaFunction = ({data}) => {
  return [
    {title: `Hydrogen | ${data?.product.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

// TODO: Remove MOCK_PRODUCTS when switching to real Shopify API (brigadeus_products.csv)
const MOCK_PRODUCTS: Record<string, ProductFragment> = {
  'race-horse-cycling-jacket': {
    id: 'gid://shopify/Product/1',
    handle: 'race-horse-cycling-jacket',
    title: 'Race Horse Cycling Jacket',
    vendor: 'Brigade',
    descriptionHtml: '<p>Mesh lined lightweight polyester windbreaker featuring fabric printed body artwork and 3M piping details.</p>',
    description: 'Mesh lined lightweight polyester windbreaker featuring fabric printed body artwork and 3M piping details.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/1',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-1',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0017_Layer_43_716b1544-f792-4cd5-988a-6f9bb8734531.jpg?v=1775171452',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '248.00', currencyCode: 'USD'},
      product: {title: 'Race Horse Cycling Jacket', handle: 'race-horse-cycling-jacket'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'race-horse-cycling-jacket-brown': {
    id: 'gid://shopify/Product/2',
    handle: 'race-horse-cycling-jacket-brown',
    title: 'Race Horse Cycling Jacket (Brown)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Mesh lined lightweight polyester windbreaker featuring fabric printed body artwork and 3M piping details.</p>',
    description: 'Mesh lined lightweight polyester windbreaker featuring fabric printed body artwork and 3M piping details.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/2',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-2',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0021_Layer_40_210dd584-c166-43a3-bc02-5ce958607694.jpg?v=1775171427',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '248.00', currencyCode: 'USD'},
      product: {title: 'Race Horse Cycling Jacket (Brown)', handle: 'race-horse-cycling-jacket-brown'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'theo-soccer-jersey': {
    id: 'gid://shopify/Product/3',
    handle: 'theo-soccer-jersey',
    title: 'Theo Soccer Jersey',
    vendor: 'Brigade',
    descriptionHtml: '<p>A printed polyester jersey featuring the one and only, Theo. The jersey has red piping accents on the seams as well as an embroidered Brigade patch on the chest.</p>',
    description: 'A printed polyester jersey featuring the one and only, Theo. The jersey has red piping accents on the seams as well as an embroidered Brigade patch on the chest.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/3',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-3',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0009_Layer52.jpg?v=1772555217',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '112.00', currencyCode: 'USD'},
      product: {title: 'Theo Soccer Jersey', handle: 'theo-soccer-jersey'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'wize-knit-shirt-warm': {
    id: 'gid://shopify/Product/4',
    handle: 'wize-knit-shirt-warm',
    title: 'Wize Knit Shirt (Warm)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Open knit long staple cotton polo shirt featuring a two button collar closure.</p>',
    description: 'Open knit long staple cotton polo shirt featuring a two button collar closure.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/4',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-4',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0040_Layer20.jpg?v=1772555186',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '128.00', currencyCode: 'USD'},
      product: {title: 'Wize Knit Shirt (Warm)', handle: 'wize-knit-shirt-warm'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'wize-knit-shirt': {
    id: 'gid://shopify/Product/5',
    handle: 'wize-knit-shirt',
    title: 'Wize Knit Shirt',
    vendor: 'Brigade',
    descriptionHtml: '<p>Open knit long staple cotton polo shirt featuring a two button collar closure.</p>',
    description: 'Open knit long staple cotton polo shirt featuring a two button collar closure.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/5',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-5',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0038_Layer22.jpg?v=1772555149',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '128.00', currencyCode: 'USD'},
      product: {title: 'Wize Knit Shirt', handle: 'wize-knit-shirt'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'double-knee-denim-carpenter-pants': {
    id: 'gid://shopify/Product/6',
    handle: 'double-knee-denim-carpenter-pants',
    title: 'Double Knee Denim Carpenter Pants',
    vendor: 'Brigade',
    descriptionHtml: '<p>Denim double-knee carpenter pants featuring knee fading and detailed with custom Brigade rivets, leather logo patch, and gold contrast stitching. Built with functional utility pockets and reinforced paneling throughout.</p>',
    description: 'Denim double-knee carpenter pants featuring knee fading and detailed with custom Brigade rivets, leather logo patch, and gold contrast stitching. Built with functional utility pockets and reinforced paneling throughout.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/6',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-6',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0026_Layer35.jpg?v=1772555245',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '168.00', currencyCode: 'USD'},
      product: {title: 'Double Knee Denim Carpenter Pants', handle: 'double-knee-denim-carpenter-pants'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'core-logo-warm-up-track-pants': {
    id: 'gid://shopify/Product/7',
    handle: 'core-logo-warm-up-track-pants',
    title: 'Core Logo Warm Up Track Pants',
    vendor: 'Brigade',
    descriptionHtml: '<p>Nylon track pants with mesh lining. Zip off at the knee for shorts. Adjustable ankle with zipper.</p>',
    description: 'Nylon track pants with mesh lining. Zip off at the knee for shorts. Adjustable ankle with zipper.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/7',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-7',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0024_Layer37.jpg?v=1772555287',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '128.00', currencyCode: 'USD'},
      product: {title: 'Core Logo Warm Up Track Pants', handle: 'core-logo-warm-up-track-pants'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'core-logo-warm-up-track-pants-green': {
    id: 'gid://shopify/Product/8',
    handle: 'core-logo-warm-up-track-pants-green',
    title: 'Core Logo Warm Up Track Pants (Green)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Nylon track pants with mesh lining. Zip off at the knee for shorts. Adjustable ankle with zipper.</p>',
    description: 'Nylon track pants with mesh lining. Zip off at the knee for shorts. Adjustable ankle with zipper.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/8',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-8',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0024_Green_pants_copy.jpg?v=1772597840',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '128.00', currencyCode: 'USD'},
      product: {title: 'Core Logo Warm Up Track Pants (Green)', handle: 'core-logo-warm-up-track-pants-green'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'simple-logo-t-shirt-1': {
    id: 'gid://shopify/Product/9',
    handle: 'simple-logo-t-shirt-1',
    title: 'Simple Logo T-Shirt',
    vendor: 'Brigade',
    descriptionHtml: '<p>7oz t-shirt with screen printed details.</p>',
    description: '7oz t-shirt with screen printed details.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/9',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-9',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/simple_logo_tee.jpg?v=1772590142',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '48.00', currencyCode: 'USD'},
      product: {title: 'Simple Logo T-Shirt', handle: 'simple-logo-t-shirt-1'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'ron-del-brigade-t-shirt': {
    id: 'gid://shopify/Product/10',
    handle: 'ron-del-brigade-t-shirt',
    title: 'Ron Del Brigade T-Shirt',
    vendor: 'Brigade',
    descriptionHtml: '<p>7oz t-shirt with screen printed details.</p>',
    description: '7oz t-shirt with screen printed details.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/10',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-10',
        url: 'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/ron_tee.jpg?v=1772590142',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '48.00', currencyCode: 'USD'},
      product: {title: 'Ron Del Brigade T-Shirt', handle: 'ron-del-brigade-t-shirt'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'shadow-plaid-pillbox-hat': {
    id: 'gid://shopify/Product/11',
    handle: 'shadow-plaid-pillbox-hat',
    title: 'Shadow Plaid Pillbox Hat',
    vendor: 'Brigade',
    descriptionHtml: '<p>Flannel pillbox hat with a ribbon and embroidered detailing. Finished with a leather strap and brass buckle closure, and a satin-lined crown for comfort.</p>',
    description: 'Flannel pillbox hat with a ribbon and embroidered detailing. Finished with a leather strap and brass buckle closure, and a satin-lined crown for comfort.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/11',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-11',
        url: 'https://www.brigadeus.com/cdn/shop/files/Brigade_SS26_Product_Shots_0015_Layer_62.jpg?v=1772655614&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '54.00', currencyCode: 'USD'},
      product: {title: 'Shadow Plaid Pillbox Hat', handle: 'shadow-plaid-pillbox-hat'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'pronto-llegra-trucker-hat-blue': {
    id: 'gid://shopify/Product/12',
    handle: 'pronto-llegra-trucker-hat-blue',
    title: 'Pronto Llegara Trucker Hat (Blue)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.</p>',
    description: 'Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/12',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-12',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0001_Layer17.jpg?v=1775166217&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '48.00', currencyCode: 'USD'},
      product: {title: 'Pronto Llegara Trucker Hat (Blue)', handle: 'pronto-llegra-trucker-hat-blue'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'pronto-llegra-trucker-hat': {
    id: 'gid://shopify/Product/13',
    handle: 'pronto-llegra-trucker-hat',
    title: 'Pronto Llegara Trucker Hat',
    vendor: 'Brigade',
    descriptionHtml: '<p>Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.</p>',
    description: 'Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/13',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-13',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0003_Layer15.jpg?v=1775166269&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '48.00', currencyCode: 'USD'},
      product: {title: 'Pronto Llegara Trucker Hat', handle: 'pronto-llegra-trucker-hat'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'pronto-llegra-trucker-hat-camo': {
    id: 'gid://shopify/Product/14',
    handle: 'pronto-llegra-trucker-hat-camo',
    title: 'Pronto Llegara Trucker Hat (Camo)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.</p>',
    description: 'Poly/cotton mix foam trucker hat featuring an embroidered front patch and an embroidered side patch.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/14',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-14',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0004_Layer14.jpg?v=1775166300&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '48.00', currencyCode: 'USD'},
      product: {title: 'Pronto Llegara Trucker Hat (Camo)', handle: 'pronto-llegra-trucker-hat-camo'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'zion-jacket-copy': {
    id: 'gid://shopify/Product/15',
    handle: 'zion-jacket-copy',
    title: 'Leopard Safari Jacket',
    vendor: 'Brigade',
    descriptionHtml: '<p>The silhouette draws inspiration from vintage wading jackets, blending classic charm with a modern edge. This jacket features a leopard print with a mesh overlay and is lined with taped seams. There are four external and two internal pockets.</p>',
    description: 'The silhouette draws inspiration from vintage wading jackets, blending classic charm with a modern edge. This jacket features a leopard print with a mesh overlay and is lined with taped seams. There are four external and two internal pockets.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/15',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-15',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0007_Layer54.jpg?v=1772554654&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '260.00', currencyCode: 'USD'},
      product: {title: 'Leopard Safari Jacket', handle: 'zion-jacket-copy'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'wide-cargo-shorts-copy': {
    id: 'gid://shopify/Product/16',
    handle: 'wide-cargo-shorts-copy',
    title: 'Safari Wide Cargo Shorts',
    vendor: 'Brigade',
    descriptionHtml: '<p>An effortless cross between balloon shorts and knee length cargos. The leg opening drawstrings allow personal customization of the fit, and the darting on the thighs accentuates the A-frame shape. The front panels of the shorts feature two cargo pockets with hidden snap closures.</p>',
    description: 'An effortless cross between balloon shorts and knee length cargos. The leg opening drawstrings allow personal customization of the fit, and the darting on the thighs accentuates the A-frame shape. The front panels of the shorts feature two cargo pockets with hidden snap closures.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/16',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-16',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0013_Layer48.jpg?v=1772554687&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '140.00', currencyCode: 'USD'},
      product: {title: 'Safari Wide Cargo Shorts', handle: 'wide-cargo-shorts-copy'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'lares-flag-sweater': {
    id: 'gid://shopify/Product/17',
    handle: 'lares-flag-sweater',
    title: 'Lares Flag Sweater',
    vendor: 'Brigade',
    descriptionHtml: '<p>Brushed mohair knit sweater featuring a jacquard knit Lares Flag design. The Lares Flag is one of the original revolutionist flags of Puerto Rico.</p>',
    description: 'Brushed mohair knit sweater featuring a jacquard knit Lares Flag design. The Lares Flag is one of the original revolutionist flags of Puerto Rico.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/17',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-17',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0042_Layer18.jpg?v=1772554728&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '168.00', currencyCode: 'USD'},
      product: {title: 'Lares Flag Sweater', handle: 'lares-flag-sweater'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'pronto-llegra-vegan-leather-vest': {
    id: 'gid://shopify/Product/18',
    handle: 'pronto-llegra-vegan-leather-vest',
    title: 'Pronto Llegara Leather Vest',
    vendor: 'Brigade',
    descriptionHtml: '<p>Vegan leather vest featuring a quilted satin polyester lining, embroidered back art, and embroidered patches throughout.</p>',
    description: 'Vegan leather vest featuring a quilted satin polyester lining, embroidered back art, and embroidered patches throughout.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/18',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-18',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0058_Layer2.jpg?v=1772554770&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '184.00', currencyCode: 'USD'},
      product: {title: 'Pronto Llegara Leather Vest', handle: 'pronto-llegra-vegan-leather-vest'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'pronto-llegra-vegan-leather-vest-1': {
    id: 'gid://shopify/Product/19',
    handle: 'pronto-llegra-vegan-leather-vest-1',
    title: 'Pronto Llegara Leather Vest (Alt)',
    vendor: 'Brigade',
    descriptionHtml: '<p>Vegan leather vest featuring a quilted satin polyester lining, embroidered back art, and embroidered patches throughout.</p>',
    description: 'Vegan leather vest featuring a quilted satin polyester lining, embroidered back art, and embroidered patches throughout.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/19',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-19',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0055_Layer5.jpg?v=1772554830&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '184.00', currencyCode: 'USD'},
      product: {title: 'Pronto Llegara Leather Vest (Alt)', handle: 'pronto-llegra-vegan-leather-vest-1'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
  'brigade-standard-issue-cargo-pants': {
    id: 'gid://shopify/Product/20',
    handle: 'brigade-standard-issue-cargo-pants',
    title: 'Standard Issue Cargo Pants',
    vendor: 'Brigade',
    descriptionHtml: '<p>Ripstop cotton pants featuring hidden snap closure cargo pockets, a woven knee patch, and an adjustable waist and ankle.</p>',
    description: 'Ripstop cotton pants featuring hidden snap closure cargo pockets, a woven knee patch, and an adjustable waist and ankle.',
    encodedVariantExistence: '',
    encodedVariantAvailability: '',
    options: [],
    selectedOrFirstAvailableVariant: {
      availableForSale: true,
      id: 'gid://shopify/ProductVariant/20',
      sku: '',
      title: 'Default Title',
      compareAtPrice: null,
      image: {
        __typename: 'Image',
        id: 'img-20',
        url: 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0030_Layer31.jpg?v=1772554888&width=1066',
        altText: null,
        width: 1066,
        height: 1066,
      },
      price: {amount: '168.00', currencyCode: 'USD'},
      product: {title: 'Standard Issue Cargo Pants', handle: 'brigade-standard-issue-cargo-pants'},
      selectedOptions: [],
      unitPrice: null,
    },
    adjacentVariants: [],
    seo: {description: null, title: null},
  } as unknown as ProductFragment,
};

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  // TODO: Re-enable when switching from mock data to real Shopify API
  // const {storefront} = context;
  // const [{product}] = await Promise.all([
  //   storefront.query(PRODUCT_QUERY, {
  //     variables: {handle, selectedOptions: getSelectedProductOptions(request)},
  //   }),
  //   // Add other queries here, so that they are loaded in parallel
  // ]);
  // if (!product?.id) {
  //   throw new Response(null, {status: 404});
  // }
  // redirectIfHandleIsLocalized(request, {handle, data: product});
  // return {product};

  const product = MOCK_PRODUCTS[handle] ?? MOCK_PRODUCTS['race-horse-cycling-jacket'];
  return {product};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context, params}: Route.LoaderArgs) {
  // Put any API calls that is not critical to be available on first page render
  // For example: product reviews, product recommendations, social feeds.

  return {};
}

export default function Product() {
  const {product} = useLoaderData<typeof loader>();

  // Optimistically selects a variant with given available variant information
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Sets the search param to the selected variant without navigation
  // only when no search params are set in the url
  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  // Get the product options array
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;

  return (
    <>
      <div className="bg-chariot-black min-h-screen w-full grid grid-cols-2">
        {/* Left: Product Info */}
        <div className="flex flex-col px-12 pt-20 text-white">
          <div className="flex flex-col gap-0 max-w-sm">
            <span className="type-h3-serif m-0">
              {/* TOOD: Change hardcode */}
              <span className="italic">Brigade </span>
              <span>{title}</span>
            </span>
            <div className="type-h5-sans">
              <ProductPrice
                price={selectedVariant?.price}
                compareAtPrice={selectedVariant?.compareAtPrice}
              />
            </div>
          </div>
          <div className="mt-10">
            <ProductForm
              productOptions={productOptions}
              selectedVariant={selectedVariant}
            />
          </div>
          <div
            className="type-h6-sans mt-16 max-w-140"
            dangerouslySetInnerHTML={{__html: descriptionHtml}}
          />
        </div>

        {/* Right: Product Image */}
        <ProductImage image={selectedVariant?.image} />
      </div>
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;
