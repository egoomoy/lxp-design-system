import { registry } from '@/entities/component-registry';
import { ReviewList } from './ReviewList';

registry.register({
  id: 'review-list',
  name: '수강 후기 목록',
  category: 'feedback',
  description: '수강생 후기를 목록으로 표시하는 컴포넌트',
  thumbnail: '/thumbnails/review-list.png',
  importPath: '@/components/review-list',
  exportName: 'ReviewList',
  props: [
    {
      name: 'reviews',
      label: '후기 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { author: '김수강', rating: 5, text: '정말 좋은 강의입니다!' },
        { author: '이학생', rating: 4, text: '체계적인 커리큘럼이 좋았어요.' },
      ],
    },
  ],
  component: ReviewList,
});
