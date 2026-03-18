import { registry } from '@/entities/component-registry';
import { LxpBadgeGroup } from './LxpBadgeGroup';

registry.register({
  id: 'lxp-badge-group',
  name: 'LXP 뱃지 그룹',
  category: 'navigation',
  description: '태그/뱃지 그룹 (카테고리, 언어 등)',
  thumbnail: '/thumbnails/lxp-badge-group.png',
  importPath: '@/components/lxp-badge-group',
  exportName: 'LxpBadgeGroup',
  props: [
    {
      name: 'badges',
      label: '뱃지 목록',
      type: 'array',
      required: false,
      defaultValue: ['한국어', '개발', 'AI/머신러닝'],
      itemSchema: [
        { name: 'label', label: '뱃지명', type: 'text', required: false, defaultValue: '' },
      ],
    },
    {
      name: 'variant',
      label: '스타일',
      type: 'select',
      required: false,
      defaultValue: 'filled',
      options: [
        { label: 'Filled', value: 'filled' },
        { label: 'Outlined', value: 'outlined' },
      ],
    },
  ],
  component: LxpBadgeGroup,
});
