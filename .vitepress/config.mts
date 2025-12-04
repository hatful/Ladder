import { defineConfig } from 'vitepress'
import { resolve } from 'path'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 站点元数据
  title: 'GFW 绕过工具知识库',
  description: '全面的翻墙工具对比、技术分析和最佳实践指南',
  lang: 'zh-CN',

  // 站点配置
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true, // 临时忽略死链接，待后续完善页面

  // 主题配置
  themeConfig: {
    // 网站标题和 Logo
    siteTitle: 'GFW 知识库',
    logo: '/logo.svg',

    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '工具文档', link: '/tools/' },
      {
        text: '对比分析',
        items: [
          { text: '综合对比', link: '/comparisons/complete-comparison' },
          { text: '场景推荐', link: '/recommendations/' },
        ]
      },
      { text: '可视化', link: '/visualizations/' },
      { text: '时间线', link: '/timeline/' },
      {
        text: '指南',
        items: [
          { text: '快速入门', link: '/guide/getting-started' },
          { text: '部署教程', link: '/guide/deployment' },
          { text: '常见问题', link: '/guide/faq' },
        ]
      },
    ],

    // 侧边栏
    sidebar: {
      '/tools/': [
        {
          text: '🚀 推荐工具 (2024)',
          collapsed: false,
          items: [
            { text: 'Xray (Reality)', link: '/tools/xray/' },
            { text: 'Trojan', link: '/tools/trojan/' },
            { text: 'Hysteria 2', link: '/tools/hysteria/' },
            { text: 'NaiveProxy', link: '/tools/naiveproxy/' },
          ]
        },
        {
          text: '🛠️ 其他现代工具',
          collapsed: false,
          items: [
            { text: 'V2Ray', link: '/tools/v2ray/' },
            { text: 'WireGuard', link: '/tools/wireguard/' },
            { text: 'Tor', link: '/tools/tor/' },
            { text: 'Outline', link: '/tools/outline/' },
          ]
        },
        {
          text: '📦 客户端工具',
          collapsed: false,
          items: [
            { text: 'Clash', link: '/tools/clash/' },
          ]
        },
        {
          text: '📚 历史参考',
          collapsed: true,
          items: [
            { text: 'Shadowsocks', link: '/tools/shadowsocks/' },
            { text: 'ShadowsocksR', link: '/tools/shadowsocksr/' },
            { text: 'OpenVPN', link: '/tools/openvpn/' },
          ]
        },
      ],
      '/guide/': [
        {
          text: '📖 指南',
          items: [
            { text: '快速入门', link: '/guide/getting-started' },
            { text: '部署教程', link: '/guide/deployment' },
            { text: '常见问题', link: '/guide/faq' },
          ]
        },
      ],
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/gfw-bestpractice' }
    ],

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/yourusername/gfw-bestpractice/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    },

    // 页脚
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2024 GFW BestPractice'
    },

    // 搜索
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },

    // 大纲配置
    outline: {
      level: [2, 3],
      label: '页面导航'
    },

    // 文档页脚
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    // 返回顶部
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },

  // Markdown 配置
  markdown: {
    lineNumbers: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  },

  // Head 配置
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'GFW 绕过工具知识库' }],
    ['meta', { property: 'og:description', content: '全面的翻墙工具对比、技术分析和最佳实践指南' }],
  ],

  // Vue 配置
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.includes('-')
      }
    }
  },

  // Vite 配置
  vite: {
    resolve: {
      alias: {
        '@': resolve(__dirname, '../'),
        '@data': resolve(__dirname, '../data'),
        '@components': resolve(__dirname, './components'),
      }
    },
    server: {
      port: 5173,
      host: true
    }
  }
})
