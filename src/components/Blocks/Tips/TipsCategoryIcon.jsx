import React from 'react';
import Icon from '@plone/volto/components/theme/Icon/Icon';

import lightbulbSVG from '../../../icons/lightbulb.svg';
import shieldLockSVG from '../../../icons/shield-lock.svg';
import chatSquareDotsSVG from '../../../icons/chat-square-dots.svg';

const categoryIcons = {
  denk: lightbulbSVG,
  bescherm: shieldLockSVG,
  meld: chatSquareDotsSVG,
};

const TipsCategoryIcon = ({ category }) => {
  const token = typeof category === 'string' ? category : category?.token;
  const icon = categoryIcons[token] || lightbulbSVG;

  return (
    <span
      className={`tips-category-icon tips-category-icon-${token || 'default'}`}
    >
      <Icon name={icon} size="24px" />
    </span>
  );
};

export default TipsCategoryIcon;
