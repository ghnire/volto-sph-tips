const TipsSchema = () => ({
  title: 'Tips',
  fieldsets: [
    {
      id: 'default',
      title: 'General',
      fields: [
        'widgetTitle',
        'showTitle',
        'showLogo',
        'linkHref',
        'showCategoryIcon',
        'showNavigation',
      ],
    },
    {
      id: 'query',
      title: 'Query',
      fields: ['querystring'],
    },
  ],
  properties: {
    widgetTitle: {
      title: 'Widget title',
      type: 'string',
    },
    showTitle: {
      title: 'Show title',
      type: 'boolean',
      default: true,
    },
    showLogo: {
      title: 'Show logo',
      type: 'boolean',
      default: true,
    },
    linkHref: {
      title: 'Link URL',
      widget: 'object_browser',
      mode: 'link',
      allowExternals: true,
    },
    showCategoryIcon: {
      title: 'Show category icon',
      type: 'boolean',
      default: true,
    },
    showNavigation: {
      title: 'Show navigation',
      type: 'boolean',
      default: true,
    },
    querystring: {
      title: 'Query',
      widget: 'querystring',
    },
  },
  required: [],
});

export default TipsSchema;
