import { registry } from '@/entities/component-registry';
import { LxpCourseHeader } from './LxpCourseHeader';

registry.register({
  id: 'lxp-course-header',
  name: 'LXP 과정 헤더',
  category: 'hero',
  description: '과정 상세 상단 헤더 (제목, 뱃지, 메타정보, 통계)',
  thumbnail: '/thumbnails/lxp-course-header.png',
  importPath: '@/components/lxp-course-header',
  exportName: 'LxpCourseHeader',
  props: [
    { name: 'title', label: '과정 제목', type: 'text', required: true, defaultValue: '과정 제목' },
    { name: 'category', label: '카테고리', type: 'text', required: false, defaultValue: '개발' },
    { name: 'learningType', label: '학습 유형', type: 'text', required: false, defaultValue: '온라인' },
    { name: 'duration', label: '학습 시간', type: 'text', required: false, defaultValue: '12시간' },
    { name: 'rating', label: '평점', type: 'number', required: false, defaultValue: 4.2 },
    { name: 'views', label: '조회수', type: 'number', required: false, defaultValue: 0 },
    { name: 'likes', label: '좋아요 수', type: 'number', required: false, defaultValue: 0 },
    { name: 'badges', label: '뱃지 목록', type: 'array', required: false, defaultValue: ['신규', '추천'] },
  ],
  component: LxpCourseHeader,
});
