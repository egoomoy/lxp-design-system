import { registry } from '@/entities/component-registry';
import { PricingCard } from './PricingCard';

registry.register({
  id: 'pricing-card',
  name: '가격 카드',
  category: 'content',
  description: '강의 가격 플랜을 표시하는 카드 컴포넌트',
  thumbnail: '/thumbnails/pricing-card.png',
  importPath: '@/components/pricing-card',
  exportName: 'PricingCard',
  props: [
    {
      name: 'title',
      label: '플랜 이름',
      type: 'text',
      required: true,
      defaultValue: '기본',
    },
    {
      name: 'price',
      label: '가격',
      type: 'number',
      required: false,
      defaultValue: 0,
    },
    {
      name: 'features',
      label: '기능 목록',
      type: 'array',
      required: false,
      defaultValue: ['무제한 수강', '수료증 발급', '질문 답변'],
    },
    {
      name: 'highlighted',
      label: '강조 표시',
      type: 'boolean',
      required: false,
      defaultValue: false,
    },
  ],
  component: PricingCard,
});
