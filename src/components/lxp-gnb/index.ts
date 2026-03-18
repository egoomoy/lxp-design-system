import { registry } from '@/entities/component-registry';
import { LxpGnb } from './LxpGnb';

registry.register({
  id: 'lxp-gnb',
  name: 'LXP GNB',
  category: 'navigation',
  description: 'LXP 글로벌 네비게이션 바',
  thumbnail: '/thumbnails/lxp-gnb.png',
  importPath: '@/components/lxp-gnb',
  exportName: 'LxpGnb',
  props: [
    { name: 'logo', label: '로고 텍스트', type: 'text', required: false, defaultValue: 'LXP' },
    {
      name: 'menuItems',
      label: '메뉴 항목',
      type: 'array',
      required: false,
      defaultValue: ['홈', '과정 카탈로그', '마이페이지', '학습현황'],
      itemSchema: [{ name: 'label', label: '메뉴명', type: 'text', required: false, defaultValue: '' }],
    },
    { name: 'userName', label: '사용자명', type: 'text', required: false, defaultValue: '김학습' },
  ],
  component: LxpGnb,
});
