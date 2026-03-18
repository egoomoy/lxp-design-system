import { registry } from '@/entities/component-registry';
import { CourseCard } from './CourseCard';

registry.register({
  id: 'course-card',
  name: '강의 카드',
  category: 'content',
  description: '강의 썸네일, 제목, 강사, 가격을 표시하는 카드',
  thumbnail: '/thumbnails/course-card.png',
  importPath: '@/components/course-card',
  exportName: 'CourseCard',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'instructor', label: '강사명', type: 'text', required: true, defaultValue: '강사' },
    { name: 'price', label: '가격', type: 'number', required: false, defaultValue: 0 },
    { name: 'thumbnail', label: '썸네일', type: 'image', required: false, defaultValue: '/placeholder.png' },
    { name: 'rating', label: '평점', type: 'number', required: false, defaultValue: 0 },
  ],
  component: CourseCard,
});
