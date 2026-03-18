import { registry } from '@/entities/component-registry';
import { Pagination } from './Pagination';

registry.register({
  id: 'pagination',
  name: '페이지네이션',
  category: 'navigation',
  description: '목록 페이지 하단의 페이지 이동 컨트롤. 최대 7페이지 번호 표시.',
  thumbnail: '/thumbnails/pagination.png',
  importPath: '@/components/pagination',
  exportName: 'Pagination',
  props: [
    { name: 'totalPages', label: '전체 페이지 수', type: 'number', required: false, defaultValue: 10 },
    { name: 'currentPage', label: '현재 페이지', type: 'number', required: false, defaultValue: 1 },
  ],
  component: Pagination,
});
