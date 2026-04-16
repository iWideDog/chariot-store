import * as React from 'react';
import {Pagination} from '@shopify/hydrogen';
import {InfiniteScrollObserver} from './InfiniteScrollObserver';

/**
 * <PaginatedResourceSection> encapsulates the previous and next pagination behaviors throughout your application.
 */
export function PaginatedResourceSection<NodesType>({
  connection,
  children,
  ariaLabel,
  resourcesClassName,
}: {
  connection: React.ComponentProps<typeof Pagination<NodesType>>['connection'];
  children: React.FunctionComponent<{node: NodesType; index: number}>;
  ariaLabel?: string;
  resourcesClassName?: string;
}) {
  return (
    <Pagination connection={connection}>
      {({nodes, isLoading, nextPageUrl, hasNextPage, state}) => {
        const resourcesMarkup = nodes.map((node, index) =>
          children({node, index}),
        );

        return (
          <div>
            {resourcesClassName ? (
              <div
                aria-label={ariaLabel}
                className={resourcesClassName}
                role={ariaLabel ? 'region' : undefined}
              >
                {resourcesMarkup}
              </div>
            ) : (
              resourcesMarkup
            )}
            <InfiniteScrollObserver
              pageUrl={nextPageUrl}
              hasPage={hasNextPage}
              isLoading={isLoading}
              state={state}
            />
          </div>
        );
      }}
    </Pagination>
  );
}
