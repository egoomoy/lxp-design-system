import { registry } from '@/entities/component-registry';
import { CTABanner } from './CTABanner';

registry.register({
  id: 'cta-banner',
  name: 'CTA 배너',
  category: 'general',
  description: '행동 유도 버튼이 있는 배너 컴포넌트',
  thumbnail: '/thumbnails/cta-banner.png',
  importPath: '@/components/cta-banner',
  exportName: 'CTABanner',
  props: [
    {
      name: 'title',
      label: '제목',
      type: 'text',
      required: true,
      defaultValue: '지금 시작하세요',
    },
    {
      name: 'description',
      label: '설명',
      type: 'text',
      required: false,
      defaultValue: '',
    },
    {
      name: 'buttonText',
      label: '버튼 텍스트',
      type: 'text',
      required: false,
      defaultValue: '시작하기',
    },
  ],
  component: CTABanner,
});
