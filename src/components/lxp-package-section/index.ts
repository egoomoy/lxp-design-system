import { registry } from '@/entities/component-registry';
import { LxpPackageSection } from './LxpPackageSection';

registry.register({
  id: 'lxp-package-section',
  name: 'LXP 패키지/연관과정',
  category: 'content',
  description: '패키지/연관과정 가로 스크롤 섹션',
  thumbnail: '/thumbnails/lxp-package-section.png',
  importPath: '@/components/lxp-package-section',
  exportName: 'LxpPackageSection',
  props: [
    { name: 'title', label: '섹션 제목', type: 'text', required: false, defaultValue: '패키지' },
    { name: 'count', label: '과정 수', type: 'number', required: false, defaultValue: 5 },
    {
      name: 'courses',
      label: '과정 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { title: '카피라이팅 공식', description: '마이크로 러닝 패키지', badge: 'HOT' },
        { title: 'Spring Framework', description: 'OpenAPI 서비스 필수요소', badge: '' },
        { title: '리더십 기르기', description: '마이크로 러닝 패키지', badge: 'NEW' },
        { title: '파이썬 업무자동화', description: '기본부터 실무까지', badge: '' },
      ],
      itemSchema: [
        { name: 'title', label: '강의 제목', type: 'text', required: false, defaultValue: '' },
        { name: 'description', label: '강의 설명', type: 'text', required: false, defaultValue: '' },
        { name: 'badge', label: '뱃지', type: 'text', required: false, defaultValue: '' },
      ],
    },
  ],
  component: LxpPackageSection,
});
