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

  const images = ['https://picsum.photos/200/300'];
  images.push(...images);
  images.push(...images);
  images.push(...images);

  return (
    <section className="relative isolate bg-chariot-black h-screen w-screen flex items-center justify-center overflow-hidden">
      <MarqueeBackground images={images} />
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
                className="h-full object-cover aspect-4/3 blur-sm grayscale"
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
