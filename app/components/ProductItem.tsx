import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {
  ProductItemFragment,
  CollectionItemFragment,
  // RecommendedProductFragment,
} from 'storefrontapi.generated';
import {useVariantUrl} from '~/lib/variants';

export function ProductItem({
  product,
  loading,
}: {
  product: CollectionItemFragment | ProductItemFragment;
  // | RecommendedProductFragment;
  loading?: 'eager' | 'lazy';
}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  return (
    <Link
      className="h-full w-full flex flex-col gap-2"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
    >
      {image && (
        <Image
          alt={image.altText || product.title}
          data={image}
          loading={loading}
          aspectRatio='3/5'
          sizes="(min-width: 45em) 400px, 100vw"
        />
      )}
      <div className="mt-1 shrink-0 flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="type-h6-sans-bold">{product.title}</span>
          <span className="type-small-sans-bold">{product.vendor}</span>
        </div>
        <span className="type-h6-sans">
          <Money data={product.priceRange.minVariantPrice} />
        </span>
      </div>
    </Link>
  );
}
