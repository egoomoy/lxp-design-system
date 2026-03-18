import { registry } from '@/entities/component-registry';
import { LxpTab } from './LxpTab';

registry.register({
  id: 'lxp-tab',
  name: 'LXP 탭',
  category: 'navigation',
  description: '학습자 페이지용 탭 네비게이션',
  thumbnail: '/thumbnails/lxp-tab.png',
  importPath: '@/components/lxp-tab',
  exportName: 'LxpTab',
  props: [
    {
      name: 'tabs',
      label: '탭 목록',
      type: 'array',
      required: false,
      defaultValue: ['학습현황', '진행중', '완료', '관심목록'],
      itemSchema: [{ name: 'label', label: '탭명', type: 'text', required: false, defaultValue: '' }],
    },
    { name: 'activeIndex', label: '활성 탭 인덱스', type: 'number', required: false, defaultValue: 0 },
  ],
  component: LxpTab,
});
