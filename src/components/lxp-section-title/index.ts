import { registry } from '@/entities/component-registry';
import { LxpSectionTitle } from './LxpSectionTitle';

registry.register({
  id: 'lxp-section-title',
  name: 'LXP 섹션 제목',
  category: 'content',
  description: '번호 + 제목 + 더보기 버튼이 있는 섹션 헤더',
  thumbnail: '/thumbnails/lxp-section-title.png',
  importPath: '@/components/lxp-section-title',
  exportName: 'LxpSectionTitle',
  props: [
    { name: 'number', label: '섹션 번호', type: 'text', required: false, defaultValue: '' },
    { name: 'title', label: '섹션 제목', type: 'text', required: true, defaultValue: '섹션 제목' },
    { name: 'showExpand', label: '더보기 버튼 표시', type: 'boolean', required: false, defaultValue: false },
  ],
  component: LxpSectionTitle,
});
