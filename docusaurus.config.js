// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/github");
const darkCodeTheme = require("prism-react-renderer/themes/dracula");
const rootDeployment = process.env.KOZZ_DOCS_ROOT === "1" || process.env.VERCEL === "1";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Kozz",
  favicon: "img/favicon.ico",

  url: process.env.DOCUSAURUS_URL || (rootDeployment
    ? "https://docs.kozz-bot.com.br"
    : "https://gramont.digital"),
  baseUrl: rootDeployment ? "/" : "/kozz-docs/",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "throw",

  i18n: {
    defaultLocale: "pt-BR",
    locales: ["pt-BR", "en"],
    localeConfigs: {
      "pt-BR": { label: "Português (Brasil)" },
      en: { label: "English" },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl:
            "https://github.com/Kozz-Bot/kozz-docs/tree/master/",
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      navbar: {
        title: "Kozz",
        items: [
          {
            type: "docSidebar",
            sidebarId: "selfHostingSidebar",
            label: "Self-hosting",
            position: "left",
          },
          {
            type: "docSidebar",
            sidebarId: "connectSidebar",
            label: "Kozz Connect",
            position: "left",
          },
          {
            type: "docSidebar",
            sidebarId: "frameworkSidebar",
            label: "Framework",
            position: "left",
          },
          {
            type: "localeDropdown",
            position: "right",
          },
          {
            href: "https://github.com/Kozz-Bot",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Comunidade",
            items: [
              {
                label: "Discord",
                href: "https://discord.gg/ZHUuK9uKJ9",
              },
              {
                label: "WhatsApp",
                href: "https://chat.whatsapp.com/JYbCg4aW0DiAfcB1fgLJEP",
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Kozz Bot`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
