import { registry } from '@/entities/component-registry';
import { LxpScoreCard } from './LxpScoreCard';

registry.register({
  id: 'lxp-score-card',
  name: 'LXP 이수기준 카드',
  category: 'content',
  description: '이수기준 점수 카드 그리드 (진도율, 시험, 과제 등)',
  thumbnail: '/thumbnails/lxp-score-card.png',
  importPath: '@/components/lxp-score-card',
  exportName: 'LxpScoreCard',
  props: [
    {
      name: 'criteria',
      label: '이수기준 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { label: '진도율', score: 80, total: 100 },
        { label: '시험', score: 60, total: 100 },
        { label: '과제', score: 70, total: 100 },
        { label: '토론', score: 0, total: 0 },
      ],
    },
  ],
  component: LxpScoreCard,
});
