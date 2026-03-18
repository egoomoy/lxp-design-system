import { registry } from '@/entities/component-registry';
import { StatsBar } from './StatsBar';

registry.register({
  id: 'stats-bar',
  name: '통계 바',
  category: 'general',
  description: '주요 통계 수치를 가로로 나열해 표시하는 컴포넌트',
  thumbnail: '/thumbnails/stats-bar.png',
  importPath: '@/components/stats-bar',
  exportName: 'StatsBar',
  props: [
    {
      name: 'stats',
      label: '통계 항목',
      type: 'array',
      required: false,
      defaultValue: [
        { label: '수강생', value: '12,000+' },
        { label: '강의 수', value: '350+' },
        { label: '만족도', value: '98%' },
      ],
    },
  ],
  component: StatsBar,
});
