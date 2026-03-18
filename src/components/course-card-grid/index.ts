import { registry } from '@/entities/component-registry';
import { CourseCardGrid } from './CourseCardGrid';

registry.register({
  id: 'course-card-grid',
  name: '강의 카드 그리드',
  category: 'content',
  description: '강의 카드를 그리드 레이아웃으로 표시하는 컨테이너. 컬럼 수와 간격 조절 가능.',
  thumbnail: '/thumbnails/course-card-grid.png',
  importPath: '@/components/course-card-grid',
  exportName: 'CourseCardGrid',
  props: [
    { name: 'columns', label: '컬럼 수', type: 'number', required: false, defaultValue: 3 },
    { name: 'gap', label: '간격', type: 'number', required: false, defaultValue: 6 },
    { name: 'title', label: '섹션 제목', type: 'text', required: false, defaultValue: '인기 강의' },
  ],
  component: CourseCardGrid,
});
