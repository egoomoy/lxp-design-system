import { registry } from '@/entities/component-registry';
import { InstructorProfile } from './InstructorProfile';

registry.register({
  id: 'instructor-profile',
  name: '강사 프로필',
  category: 'content',
  description: '강사 아바타, 이름, 소개, 강의 수, 수강생 수를 표시하는 프로필 카드.',
  thumbnail: '/thumbnails/instructor-profile.png',
  importPath: '@/components/instructor-profile',
  exportName: 'InstructorProfile',
  props: [
    { name: 'name', label: '강사명', type: 'text', required: true, defaultValue: '강사명' },
    { name: 'bio', label: '강사 소개', type: 'text', required: false, defaultValue: '강사 소개' },
    { name: 'avatar', label: '아바타 이미지', type: 'image', required: false, defaultValue: '' },
    { name: 'courseCount', label: '강의 수', type: 'number', required: false, defaultValue: 0 },
    { name: 'studentCount', label: '수강생 수', type: 'number', required: false, defaultValue: 0 },
  ],
  component: InstructorProfile,
});
