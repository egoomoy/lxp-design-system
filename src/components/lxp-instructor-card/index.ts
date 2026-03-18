import { registry } from '@/entities/component-registry';
import { LxpInstructorCard } from './LxpInstructorCard';

registry.register({
  id: 'lxp-instructor-card',
  name: 'LXP 강사 카드',
  category: 'content',
  description: '강사 프로필 카드 (아바타, 소개, 경력)',
  thumbnail: '/thumbnails/lxp-instructor-card.png',
  importPath: '@/components/lxp-instructor-card',
  exportName: 'LxpInstructorCard',
  props: [
    { name: 'name', label: '강사명', type: 'text', required: true, defaultValue: '강사명' },
    { name: 'avatar', label: '아바타 이미지', type: 'image', required: false, defaultValue: '' },
    { name: 'bio', label: '강사 소개', type: 'text', required: false, defaultValue: '강사 소개' },
    {
      name: 'careers',
      label: '경력 목록',
      type: 'array',
      required: false,
      defaultValue: ['전) OO기업 CTO', '현) OO대학교 겸임교수'],
      itemSchema: [
        { name: 'career', label: '경력', type: 'text', required: false, defaultValue: '' },
      ],
    },
  ],
  component: LxpInstructorCard,
});
