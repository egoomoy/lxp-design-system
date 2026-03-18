import { registry } from '@/entities/component-registry';
import { CategoryHero } from './CategoryHero';

registry.register({
  id: 'category-hero',
  name: '카테고리 히어로',
  category: 'hero',
  description: '카테고리 페이지 상단 히어로 영역. 아이콘, 제목, 설명 텍스트를 표시.',
  thumbnail: '/thumbnails/category-hero.png',
  importPath: '@/components/category-hero',
  exportName: 'CategoryHero',
  props: [
    { name: 'title', label: '카테고리 제목', type: 'text', required: true, defaultValue: '카테고리' },
    { name: 'description', label: '설명', type: 'text', required: false, defaultValue: '' },
    { name: 'icon', label: '아이콘', type: 'text', required: false, defaultValue: '📚' },
  ],
  component: CategoryHero,
});
