import { registry } from '@/entities/component-registry';
import { LxpFooter } from './LxpFooter';

registry.register({
  id: 'lxp-footer',
  name: 'LXP Footer',
  category: 'navigation',
  description: 'LXP 하단 푸터',
  thumbnail: '/thumbnails/lxp-footer.png',
  importPath: '@/components/lxp-footer',
  exportName: 'LxpFooter',
  props: [
    { name: 'companyName', label: '회사명', type: 'text', required: false, defaultValue: 'Company Name' },
    { name: 'copyright', label: '저작권 표시', type: 'text', required: false, defaultValue: '© 2026 All rights reserved.' },
    {
      name: 'links',
      label: '링크 목록',
      type: 'array',
      required: false,
      defaultValue: ['이용약관', '개인정보처리방침', '고객센터'],
      itemSchema: [{ name: 'label', label: '링크명', type: 'text', required: false, defaultValue: '' }],
    },
  ],
  component: LxpFooter,
});
