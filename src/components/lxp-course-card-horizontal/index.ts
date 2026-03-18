import { registry } from '@/entities/component-registry';
import { LxpCourseCardHorizontal } from './LxpCourseCardHorizontal';

registry.register({
  id: 'lxp-course-card-horizontal',
  name: 'LXP 가로형 과정 카드',
  category: 'content',
  description: '패키지/연관과정용 가로형 과정 카드',
  thumbnail: '/thumbnails/lxp-course-card-horizontal.png',
  importPath: '@/components/lxp-course-card-horizontal',
  exportName: 'LxpCourseCardHorizontal',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'description', label: '강의 설명', type: 'text', required: false, defaultValue: '' },
    { name: 'thumbnail', label: '썸네일 이미지', type: 'image', required: false, defaultValue: '' },
    { name: 'badge', label: '뱃지', type: 'text', required: false, defaultValue: '' },
  ],
  component: LxpCourseCardHorizontal,
});
