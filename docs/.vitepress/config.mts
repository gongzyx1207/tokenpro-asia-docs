
import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/docs/',
  title: 'TokenPro Asia',
  description: 'AI API Access Platform',

  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/docs/favicon.png' }]
  ],

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      title: 'TokenPro Asia',
      description: 'AI API Access Platform',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Documentation', link: '/guide/introduction' },
          { text: 'Quick Start', link: '/guide/quick-start' }
        ],
        sidebar: [
          {
            text: 'Getting Started',
            items: [
              { text: 'Introduction', link: '/guide/introduction' },
              { text: 'Quick Start', link: '/guide/quick-start' }
            ]
          },
          {
            text: 'API Documentation',
            items: [
              { text: 'API Overview', link: '/api/overview' },
              { text: 'Authentication', link: '/api/authentication' }
            ]
          }
        ]
      }
    },

    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'TokenPro Asia',
      description: 'AI API 接入平台',
      themeConfig: {
        nav: [
          { text: '首页', link: '/zh/' },
          { text: '使用指南', link: '/zh/guide/introduction' },
          { text: '快速开始', link: '/zh/guide/quick-start' }
        ],
        sidebar: [
          {
            text: '入门指南',
            items: [
              { text: '产品介绍', link: '/zh/guide/introduction' },
              { text: '快速开始', link: '/zh/guide/quick-start' }
            ]
          },
          {
            text: 'API 文档',
            items: [
              { text: 'API 概览', link: '/zh/api/overview' },
              { text: '身份认证', link: '/zh/api/authentication' }
            ]
          }
        ]
      }
    }
  },

  themeConfig: {
    i18nRouting: true,

    logo: '/tokenpro-logo.png',
    
    logoLink: {
      link: 'https://tokenpro.asia/',
      target: '_self'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/gongzyx1207/tokenpro-asia-docs' }
    ]
  }
})
