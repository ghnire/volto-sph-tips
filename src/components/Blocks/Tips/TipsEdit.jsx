import React from 'react';
import { ImageInput } from '@plone/volto/components/manage/Widgets/ImageWidget';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import config from '@plone/volto/registry';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import { BlockDataForm } from '@plone/volto/components/manage/Form';

import TipsSchema from './TipsSchema';

const TipsEdit = (props) => {
  const {
    block,
    blocksErrors,
    data = {},
    selected,
    onChangeBlock,
    navRoot,
    contentType,
  } = props;

  const Image = config.getComponent({ name: 'Image' }).component;

  const handleLogoChange = (id, image, metadata = {}) => {
    const url = image ? image['@id'] || image : '';

    onChangeBlock(block, {
      ...data,
      logoUrl: url ? flattenToAppURL(url) : '',
      logoImageField: metadata.image_field,
      logoImageScales: metadata.image_scales,
      logoAlt: data.logoAlt || metadata.title || '',
    });
  };

  return (
    <>
      <div className="block tips">
        <p>{data.widgetTitle || 'Tips block configuration'}</p>
      </div>

      <SidebarPortal selected={selected}>
        <div className="tips-logo-selector">
          <label>Widget logo</label>

          {data.logoUrl ? (
            <>
              <Image
                item={{
                  '@id': data.logoUrl,
                  image_field: data.logoImageField,
                  image_scales: data.logoImageScales,
                }}
                alt={data.logoAlt || ''}
                loading="lazy"
                responsive
              />

              <button
                type="button"
                onClick={() => handleLogoChange(null, null)}
              >
                Remove logo
              </button>
            </>
          ) : (
            <ImageInput
              onChange={handleLogoChange}
              block={block}
              id={`${block}-logo`}
              objectBrowserPickerType="image"
            />
          )}
        </div>
        <BlockDataForm
          schema={TipsSchema()}
          title="Tips"
          onChangeField={(id, value) => {
            onChangeBlock(block, {
              ...data,
              [id]: value,
            });
          }}
          onChangeBlock={onChangeBlock}
          formData={data}
          navRoot={navRoot}
          contentType={contentType}
          errors={blocksErrors}
        />
      </SidebarPortal>
    </>
  );
};

export default TipsEdit;
