import { registry } from '@/entities/component-registry';
import { CategoryNav } from './CategoryNav';

registry.register({
  id: 'category-nav',
  name: '카테고리 내비게이션',
  category: 'navigation',
  description: '카테고리 필터 탭 내비게이션. 활성 탭 강조 표시 지원.',
  thumbnail: '/thumbnails/category-nav.png',
  importPath: '@/components/category-nav',
  exportName: 'CategoryNav',
  props: [
    { name: 'categories', label: '카테고리 목록', type: 'array', required: false, defaultValue: ['전체', '개발', '디자인', '비즈니스'], itemSchema: [{ name: 'label', label: '라벨', type: 'text', required: false, defaultValue: '' }] },
    { name: 'activeIndex', label: '활성 인덱스', type: 'number', required: false, defaultValue: 0 },
  ],
  component: CategoryNav,
});
