import { registry } from '@/entities/component-registry';
import { CurriculumList } from './CurriculumList';

registry.register({
  id: 'curriculum-list',
  name: '커리큘럼 목록',
  category: 'content',
  description: '강의 커리큘럼을 섹션별로 아코디언 형태로 표시하는 목록.',
  thumbnail: '/thumbnails/curriculum-list.png',
  importPath: '@/components/curriculum-list',
  exportName: 'CurriculumList',
  props: [
    {
      name: 'sections',
      label: '섹션 목록',
      type: 'array',
      required: false,
      defaultValue: [{ title: '섹션 1', lessons: ['강의 1-1', '강의 1-2'] }, { title: '섹션 2', lessons: ['강의 2-1'] }],
      itemSchema: [{ name: 'title', label: '제목', type: 'text', required: false, defaultValue: '' }, { name: 'lessons', label: '강의 목록', type: 'array', required: false, defaultValue: [] }],
    },
  ],
  component: CurriculumList,
});
