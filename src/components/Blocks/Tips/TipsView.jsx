import React, { useState } from 'react';

import config from '@plone/volto/registry';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import withQuerystringResults from '@plone/volto/components/manage/Blocks/Listing/withQuerystringResults';
import { sortTips, getDailyTipIndex } from '../../../helpers/tips';
import TipsCategoryIcon from './TipsCategoryIcon';
import UniversalLink from '@plone/volto/components/manage/UniversalLink/UniversalLink';

const TipsView = ({ data = {}, listingItems = [] }) => {
  const Image = config.getComponent({ name: 'Image' }).component;

  const showTitle = data.showTitle !== false;
  const showLogo = data.showLogo !== false;
  const linkHref = data.linkHref?.[0]?.['@id'];
  const sortedTips = sortTips(listingItems);
  const dailyIndex = getDailyTipIndex(sortedTips);

  const [offset, setOffset] = useState(0);

  const currentIndex = sortedTips.length
    ? (dailyIndex + offset) % sortedTips.length
    : -1;

  const currentTip = currentIndex >= 0 ? sortedTips[currentIndex] : null;

  const showNavigation = data.showNavigation !== false && sortedTips.length > 1;

  const handleNextTip = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setOffset((previous) => (previous + 1) % sortedTips.length);
  };

  return (
    <div className="block tips">
      <div className="tips-card-header">
        {showTitle &&
          data.widgetTitle &&
          (linkHref ? (
            <UniversalLink href={linkHref} className="tips-header-link">
              <h3 className="tips-title">{data.widgetTitle}</h3>
            </UniversalLink>
          ) : (
            <h3 className="tips-title">{data.widgetTitle}</h3>
          ))}
      </div>

      <div className="tips-card-body">
        {showLogo &&
          data.logoUrl &&
          (linkHref ? (
            <UniversalLink href={linkHref} className="tips-logo-link">
              <div className="tips-logo">
                <Image
                  item={
                    data.logoImageScales
                      ? {
                          '@id': data.logoUrl,
                          image_field: data.logoImageField,
                          image_scales: data.logoImageScales,
                        }
                      : undefined
                  }
                  src={
                    data.logoImageScales
                      ? undefined
                      : `${flattenToAppURL(data.logoUrl)}/@@images/image`
                  }
                  alt={data.logoAlt || ''}
                  loading="lazy"
                  responsive
                />
              </div>
            </UniversalLink>
          ) : (
            <div className="tips-logo">
              <Image
                item={
                  data.logoImageScales
                    ? {
                        '@id': data.logoUrl,
                        image_field: data.logoImageField,
                        image_scales: data.logoImageScales,
                      }
                    : undefined
                }
                src={
                  data.logoImageScales
                    ? undefined
                    : `${flattenToAppURL(data.logoUrl)}/@@images/image`
                }
                alt={data.logoAlt || ''}
                loading="lazy"
                responsive
              />
            </div>
          ))}

        {currentTip && (
          <div className="tips-content">
            {linkHref ? (
              <UniversalLink href={linkHref} className="tips-message-link">
                <div className="tips-message">
                  {data.showCategoryIcon !== false && (
                    <TipsCategoryIcon category={currentTip.category} />
                  )}
                  <p className="tips-text">{currentTip.description}</p>
                </div>
              </UniversalLink>
            ) : (
              <div className="tips-message">
                {data.showCategoryIcon !== false && (
                  <TipsCategoryIcon category={currentTip.category} />
                )}
                <p className="tips-text">{currentTip.description}</p>
              </div>
            )}

            {showNavigation && (
              <button
                type="button"
                className="tips-next"
                onClick={handleNextTip}
                aria-label="Show next tip"
              >
                ›
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const TipsViewWithQuery = withQuerystringResults(TipsView);

const TipsViewWithData = (props) => (
  <TipsViewWithQuery {...props} variation={{ fullobjects: true }} />
);

export default TipsViewWithData;
