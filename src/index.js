import './theme/tips.scss';
import TipsView from './components/Blocks/Tips/TipsView';
import TipsEdit from './components/Blocks/Tips/TipsEdit';

import listSVG from '@plone/volto/icons/list-bullet.svg';

const applyConfig = (config) => {
  config.blocks.blocksConfig.tips = {
    id: 'tips',
    title: 'Tips',
    icon: listSVG,
    group: 'common',
    view: TipsView,
    edit: TipsEdit,
    restricted: false,
    mostUsed: false,
    sidebarTab: 1,
  };

  return config;
};

export default applyConfig;
