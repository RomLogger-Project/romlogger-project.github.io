import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://romlogger-project.github.io',
  integrations: [
    starlight({
      title: 'RomLogger',
      description: 'スバル車のECUを読み取り、記録し、ブラウザやAIから解析する車両ロガー。',
      logo: { src: './public/favicon.svg', alt: '' },
      defaultLocale: 'root',
      locales: {
        root: { label: '日本語', lang: 'ja' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/RomLogger-Project' },
      ],
      sidebar: [
        { slug: 'android' },
        { slug: 'windows' },
        { slug: 'server' },
        { slug: 'ai' },
        {
          label: '設計',
          translations: { en: 'Design' },
          items: [{ slug: 'design' }, { slug: 'design/data' }, { slug: 'design/remote' }],
        },
        { slug: 'safety' },
      ],
      editLink: {
        baseUrl: 'https://github.com/RomLogger-Project/romlogger-project.github.io/edit/main/',
      },
      credits: true,
    }),
  ],
});
