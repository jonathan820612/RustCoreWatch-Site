import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rustcorewatch.com',
  integrations: [
    starlight({
      title: 'RustCoreWatch',
      description:
        'Native Rust + Win32 + WebView2 System Telemetry, Thermal Lab, Hardware RGB & Operations Suite.',
      favicon: '/favicon.ico',
      logo: {
        src: './src/assets/icon-64.png',
        alt: 'RustCoreWatch',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jonathan820612/RustCoreWatch-Host-Engine',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'RustCoreWatch' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://rustcorewatch.com/og-image.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'RustCoreWatch — Native Rust Windows Telemetry, Thermal Lab & Hardware RGB',
          },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://rustcorewatch.com/og-image.png' },
        },
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#0b111b' },
        },
      ],
      sidebar: [
        {
          label: 'Feature Guides',
          items: [
            { label: 'RGB Lighting Studio', slug: 'rgb-studio' },
            { label: 'Thermal & Fan Control', slug: 'thermal-fan-control' },
            { label: 'Crash, SSD & Disk Diagnostics', slug: 'diagnostics' },
            { label: 'LAN Mesh & Homelab', slug: 'lan-mesh-homelab' },
            { label: 'Why RustCoreWatch?', slug: 'compare' },
          ],
        },
        {
          label: 'Trust & Safety',
          items: [
            { label: 'Anti-Cheat Safety', slug: 'anti-cheat' },
            { label: 'Privacy Policy', slug: 'privacy' },
            { label: 'Security Policy', slug: 'security' },
          ],
        },
        {
          label: 'Project Links',
          items: [
            { label: 'Home & Download', link: '/' },
            { label: 'Module Explorer (34)', link: '/modules/' },
            { label: 'Release Notes & Changelog', slug: 'changelog' },
            {
              label: 'GitHub Releases',
              link: 'https://github.com/jonathan820612/RustCoreWatch-Host-Engine/releases',
            },
            {
              label: 'GitHub Wiki',
              link: 'https://github.com/jonathan820612/RustCoreWatch-Host-Engine/wiki',
            },
            {
              label: 'Source Repository',
              link: 'https://github.com/jonathan820612/RustCoreWatch-Host-Engine',
            },
          ],
        },
      ],
    }),
    sitemap(),
  ],
});
