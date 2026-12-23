// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/github");
const darkCodeTheme = require("prism-react-renderer/themes/dracula");
const rootDeployment = process.env.KOZZ_DOCS_ROOT === "1" || process.env.VERCEL === "1";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Documentação do Kozz",
  tagline: "Hospede seu bot ou integre seu sistema ao Kozz Automate.",
  favicon: "img/favicon.ico",

  url: process.env.DOCUSAURUS_URL || (rootDeployment
    ? "https://docs.kozz-bot.com.br"
    : "https://gramont.digital"),
  baseUrl: rootDeployment ? "/" : "/kozz-docs/",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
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
        blog: {
          showReadingTime: true,
          editUrl:
            "https://github.com/Kozz-Bot/kozz-docs/tree/master/",
        },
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
        title: "Kozz-Bot",
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "Referência",
          },
          {
            type: "doc",
            docId: "setup",
            label: "Self-hosting",
            position: "left",
          },
          {
            type: "doc",
            docId: "automate",
            label: "Kozz Automate",
            position: "left",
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
            title: "Community",
            items: [
              {
                label: "Discord",
                href: "https://discord.gg/ZHUuK9uKJ9",
              },
              {
                label: "Whatsapp",
                href: "https://chat.whatsapp.com/JYbCg4aW0DiAfcB1fgLJEP",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Kozz Bot. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
