import {useLoaderData} from 'react-router';
import type {Route} from './+types/_index';
import type {CollectionFragment as FeaturedCollectionFragment} from 'storefrontapi.generated';
import {Marquee} from '~/components/ui/marquee';
import heroImage from '~/assets/hero.png';

/** Marquee duration in seconds for one full cycle. Lower = faster. */
const MARQUEE_SPEED = 35;

export const meta: Route.MetaFunction = () => [{title: 'Chariot Archive'}];

export async function loader(args: Route.LoaderArgs) {
  return loadCriticalData(args);
}
async function loadCriticalData({context}: Route.LoaderArgs) {
  const [{collections}] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
  ]);
  return {featuredCollection: collections.nodes[0]};
}

export default function Homepage() {
  const {featuredCollection} = useLoaderData<typeof loader>();
  return <Hero collection={featuredCollection} />;
}

const Hero = ({collection}: {collection: FeaturedCollectionFragment}) => {
  // const heroSrc = collection?.image?.url ?? heroImage;
  const heroAlt =
    collection?.image?.altText ?? collection?.title ?? 'Chariot Archive';

  // TODO: replace with dynamic product images fetched from Storefront API
  // const images = ['https://picsum.photos/200/300'];
  // images.push(...images);
  // images.push(...images);
  // images.push(...images);

  const images = [
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0017_Layer_43_716b1544-f792-4cd5-988a-6f9bb8734531.jpg?v=1775171452',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0021_Layer_40_210dd584-c166-43a3-bc02-5ce958607694.jpg?v=1775171427',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0009_Layer52.jpg?v=1772555217',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0040_Layer20.jpg?v=1772555186',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0038_Layer22.jpg?v=1772555149',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0026_Layer35.jpg?v=1772555245',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/BrigadeSS26FlatLay_0024_Layer37.jpg?v=1772555287',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/Brigade_SS26_Flat_Lay_0024_Green_pants_copy.jpg?v=1772597840',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/simple_logo_tee.jpg?v=1772590142',
    'https://cdn.shopify.com/s/files/1/0671/3534/0770/files/ron_tee.jpg?v=1772590142',
    // 'https://www.brigadeus.com/cdn/shop/files/Brigade_SS26_Product_Shots_0015_Layer_62.jpg?v=1772655614&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0001_Layer17.jpg?v=1775166217&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0003_Layer15.jpg?v=1775166269&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26TruckerHats_0004_Layer14.jpg?v=1775166300&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0007_Layer54.jpg?v=1772554654&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0013_Layer48.jpg?v=1772554687&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0042_Layer18.jpg?v=1772554728&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0058_Layer2.jpg?v=1772554770&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0055_Layer5.jpg?v=1772554830&width=1066',
    // 'https://www.brigadeus.com/cdn/shop/files/BrigadeSS26FlatLay_0030_Layer31.jpg?v=1772554888&width=1066',
  ];

  return (
    <section className="relative isolate bg-chariot-black h-screen w-screen flex items-center justify-center overflow-hidden">
      <MarqueeBackground images={[...images, ...images]} />
      <MainHeroImage src={heroImage} alt={heroAlt} />
    </section>
  );
};

interface MarqueeBackgroundProps {
  images: string[]; // Array of image URLs
}
function MarqueeBackground({images}: MarqueeBackgroundProps) {
  // Split the images into 4 equal parts, and then duplicate their contents
  const partSize = Math.floor(images.length / 4);
  const rows = [0, 1, 2, 3].map((i) => {
    const part = images.slice(i * partSize, (i + 1) * partSize);
    if (i === 3) {
      // For the last part, include any remaining images due to rounding
      part.push(...images.slice(4 * partSize));
    }
    return [...part];
  });

  return (
    <div className="absolute inset-0 py-2 flex flex-col items-center justify-around gap-2">
      {rows.map((row, rowIdx) => (
        <Marquee
          className='h-full shrink w-full flex flex-row gap-2'
          key={rowIdx}
          reverse={rowIdx % 2 === 1} // Alternate direction for each row
        >
          {row.map((src, imgIdx) => (
            <div
              key={imgIdx}
              className="shrink-0 h-full overflow-hidden"
            >
              <img
                src={src}
                alt=""
                aria-hidden="true"
                className="h-full object-cover aspect-4/3 blur-xs grayscale"
              />
            </div>
          ))}
        </Marquee>
      ))}
    </div>
  );
}

interface MainHeroImageProps {
  src: string;
  alt: string;
}
function MainHeroImage({src, alt}: MainHeroImageProps) {
  return (
    <div className='relative w-[50vw] max-h-[70vh] overflow-x-visible font-mercury text-[6rem]'>
      <span className='absolute -top-4 -left-40 text-chariot-hero-highlight z-1'>
        CHARIOT
      </span>
      <span className='absolute -top-4 -left-40 text-white z-3 mix-blend-difference'>
        CHARIOT
      </span>
      <span className='absolute -bottom-4 -right-40 text-chariot-hero-highlight z-1'>
        ARCHIVE
      </span>
      <span className='absolute -bottom-4 -right-40 text-white z-3 mix-blend-difference'>
        ARCHIVE
      </span>
      <img
        src={src}
        alt={alt}
        className="w-full object-cover z-2"
      />
    </div>
  )
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
` as const;
