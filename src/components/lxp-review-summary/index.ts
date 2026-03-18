import { registry } from '@/entities/component-registry';
import { LxpReviewSummary } from './LxpReviewSummary';

registry.register({
  id: 'lxp-review-summary',
  name: 'LXP 후기 요약',
  category: 'feedback',
  description: '과정 후기 평점 분포 + 리뷰 목록',
  thumbnail: '/thumbnails/lxp-review-summary.png',
  importPath: '@/components/lxp-review-summary',
  exportName: 'LxpReviewSummary',
  props: [
    { name: 'average', label: '평균 평점', type: 'number', required: false, defaultValue: 4.2 },
    { name: 'totalReviews', label: '총 리뷰 수', type: 'number', required: false, defaultValue: 128 },
    { name: 'distribution', label: '평점 분포 (%)', type: 'array', required: false, defaultValue: [89, 7.6, 1.8, 0.3, 0.3] },
    {
      name: 'reviews',
      label: '리뷰 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { author: '김현우', department: '전략사업본부', text: '바로 연습을 해볼 수 있다는 것이 가장 큰 장점! 효과 만점!', rating: 5 },
        { author: '황영찬', department: '전략사업본부', text: '강의를 들은 직후 바로 연습을 해볼 수 있어서 좋아요!', rating: 5 },
      ],
    },
  ],
  component: LxpReviewSummary,
});
