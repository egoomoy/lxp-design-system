import { registry } from '@/entities/component-registry';
import { RatingOverview } from './RatingOverview';

registry.register({
  id: 'rating-overview',
  name: '평점 개요',
  category: 'feedback',
  description: '강의 평점 분포와 평균을 표시하는 컴포넌트',
  thumbnail: '/thumbnails/rating-overview.png',
  importPath: '@/components/rating-overview',
  exportName: 'RatingOverview',
  props: [
    {
      name: 'average',
      label: '평균 평점',
      type: 'number',
      required: false,
      defaultValue: 4.5,
    },
    {
      name: 'totalReviews',
      label: '총 리뷰 수',
      type: 'number',
      required: false,
      defaultValue: 128,
    },
    {
      name: 'distribution',
      label: '평점 분포',
      type: 'array',
      required: false,
      defaultValue: [5, 40, 30, 20, 5],
    },
  ],
  component: RatingOverview,
});
