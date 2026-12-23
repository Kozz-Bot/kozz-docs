
// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  selfHostingSidebar: [
    'self-hosting/index',
    'self-hosting/setup',
    {type: 'ref', id: 'intro', label: 'Framework'},
  ],
  connectSidebar: [
    'connect/index',
    'connect/automate',
    {type: 'ref', id: 'intro', label: 'Framework'},
  ],
  frameworkSidebar: [
    'intro',
    'Gateway/Gateway',
    'Libraries/Libraries',
    {
      type: 'category',
      label: 'Módulos',
      link: {type: 'doc', id: 'Modules/module'},
      items: [
        'Modules/BasicUsage/BasicUsage',
        'Modules/Commands/commands',
        'Modules/Commands/parsing',
        'Modules/Commands/Methods',
        'Modules/Commands/arguments',
        'Modules/MessageTemplates/MessageTemplates',
        'Modules/Resources/resources',
        'Modules/Proxies/Proxies',
        'Modules/EventForwarding/eventforwarding',
      ],
    },
    {
      type: 'category',
      label: 'Boundaries',
      link: {type: 'doc', id: 'Boundaries/Boundaries'},
      items: [
        'Boundaries/CreatingBoundaries',
        'Boundaries/GatewayActions',
        'Boundaries/Resources',
        'Boundaries/ForwardableEvents',
        'Boundaries/Baileys',
      ],
    },
  ],
};

module.exports = sidebars;
