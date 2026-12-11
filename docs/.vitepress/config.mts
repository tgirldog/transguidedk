import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  sitemap: {
    hostname: 'https://transguide.dk'
  },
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
  head: [['link', { rel: 'icon', href: '/favicon-192x192.png' }]],
  title: "Trans Guide DK",
  cleanUrls: true,
  description: "En guide til at være trans i Danmark.",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guides', link: '/behandlingsmuligheder' }
    ],

    sidebar: [
            {
        text: '',
        items: [
          { text: 'Manifest', link: '/manifest' },
          { text: 'Om guiden', link: '/omguiden' },
          { text: 'Blog', link: '/blog'}
        ]
      },
      {
        text: 'Guides',
        collapsed: false,
        items: [
          { text: 'Behandlings Muligheder', link: '/behandlingsmuligheder' },
          { text: 'Former af HRT', link: '/formerafhrt' },
          { text: 'DIY Kilder', link: '/diykilder' },
          { text: 'Homebrewing', link: '/homebrewing' },
          { text: 'Blodprøver', link: '/blodprøver' },
          { text: 'Ressoucer', link: '/ressourcer' },
          { text: 'FAQ', link: '/faq' },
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
