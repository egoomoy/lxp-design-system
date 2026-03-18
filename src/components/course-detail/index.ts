import { registry } from '@/entities/component-registry';
import { CourseDetail } from './CourseDetail';

registry.register({
  id: 'course-detail',
  name: '강의 상세',
  category: 'content',
  description: '강의 상세 정보를 표시하는 카드. 제목, 소개, 난이도, 시간, 수강생 수 포함.',
  thumbnail: '/thumbnails/course-detail.png',
  importPath: '@/components/course-detail',
  exportName: 'CourseDetail',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'description', label: '강의 소개', type: 'text', required: false, defaultValue: '강의 소개가 들어갑니다.' },
    { name: 'level', label: '난이도', type: 'select', required: false, defaultValue: 'beginner', options: [{ label: '입문', value: 'beginner' }, { label: '중급', value: 'intermediate' }, { label: '고급', value: 'advanced' }] },
    { name: 'duration', label: '수강 시간', type: 'text', required: false, defaultValue: '12시간' },
    { name: 'students', label: '수강생 수', type: 'number', required: false, defaultValue: 0 },
  ],
  component: CourseDetail,
});
