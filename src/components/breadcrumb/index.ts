import { registry } from '@/entities/component-registry';
import { Breadcrumb } from './Breadcrumb';

registry.register({
  id: 'breadcrumb',
  name: '브레드크럼',
  category: 'navigation',
  description: '현재 페이지 위치를 계층 구조로 표시하는 내비게이션 컴포넌트.',
  thumbnail: '/thumbnails/breadcrumb.png',
  importPath: '@/components/breadcrumb',
  exportName: 'Breadcrumb',
  props: [
    { name: 'items', label: '경로 항목', type: 'array', required: false, defaultValue: ['홈', '개발', 'React'], itemSchema: [{ name: 'label', label: '라벨', type: 'text', required: false, defaultValue: '' }] },
  ],
  component: Breadcrumb,
});
