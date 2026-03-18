import { registry } from '@/entities/component-registry';
import { HeroBanner } from './HeroBanner';

registry.register({
  id: 'hero-banner',
  name: '히어로 배너',
  category: 'hero',
  description: '강의 플랫폼 메인 히어로 배너. 제목, 부제목, CTA 버튼과 배경 스타일을 지원.',
  thumbnail: '/thumbnails/hero-banner.png',
  importPath: '@/components/hero-banner',
  exportName: 'HeroBanner',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'subtitle', label: '부제목', type: 'text', required: false, defaultValue: '' },
    { name: 'ctaText', label: 'CTA 버튼 텍스트', type: 'text', required: false, defaultValue: '수강 신청' },
    { name: 'bgStyle', label: '배경 스타일', type: 'select', required: false, defaultValue: 'gradient', options: [{ label: '그라디언트', value: 'gradient' }, { label: '이미지', value: 'image' }, { label: '단색', value: 'solid' }] },
  ],
  component: HeroBanner,
});
