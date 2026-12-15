import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  locales: {
      root: {
        label: 'Danish',
        lang: 'da'
      },
      en: {
        label: 'English',
        lang: 'en',
        link: '/en/'
      }
    },
  markdown: {
    theme: {
      light: "catppuccin-latte",
      dark: "catppuccin-mocha",
    },
  },
  head: [['link', { rel: 'icon', href: '/favicon-32x32.png' }]],
  title: "Trans Guide DK",
  cleanUrls: true,
  description: "En guide til at være trans i Danmark.",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    
    nav: [
      { text: 'Home', link: '/en/' },
      { text: 'Guides', link: '/en/behandlingsmuligheder' }
    ],

    sidebar: [
            {
        items: [
          { text: 'Manifesto', link: '/en/manifest' },
          { text: 'About the guide', link: '/en/omguiden' },
          { text: 'Blog', link: '/en/blog' },
        ]
      },
      {
        text: 'Guides',
        collapsed: false,
        items: [
          { text: 'Treatment options', link: '/en/behandlingsmuligheder' },
          { text: 'Forms of HRT', link: '/en/formerafhrt' },
          { text: 'DIY sources', link: '/en/diykilder' },
          { text: 'Homebrewing', link: '/en/homebrewing' },
          { text: 'Blood tests', link: '/en/blodprøver' },
          { text: 'Resources', link: '/en/ressourcer' },
          { text: 'Legal gender and name change', link: '/en/juridisk_køn_og_navneskift' },
          { text: 'FAQ', link: '/en/faq' },
        ]
      },


    ],

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tgirldog/dktransguide' }
    ],

    
    
    
  }
})
