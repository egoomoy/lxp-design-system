import { registry } from '@/entities/component-registry';
import { LxpEnrollmentSidebar } from './LxpEnrollmentSidebar';

registry.register({
  id: 'lxp-enrollment-sidebar',
  name: 'LXP 수강신청 사이드바',
  category: 'content',
  description: '수강신청 차수 카드 목록 + 하단 고정 신청 버튼',
  thumbnail: '/thumbnails/lxp-enrollment-sidebar.png',
  importPath: '@/components/lxp-enrollment-sidebar',
  exportName: 'LxpEnrollmentSidebar',
  props: [
    {
      name: 'sessions',
      label: '차수 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { round: '1차', title: '스마트공장 구축 실무', period: '2026-01-01 ~ 2026-01-31', remaining: 7, total: 500, location: '온라인 비대면' },
        { round: '2차', title: '스마트공장 구축 및 추진실무 - MES 구축', period: '2026-02-01 ~ 2026-02-28', remaining: 15, total: 500, location: '온라인 비대면' },
        { round: '3차', title: '스마트공장 구축 심화', period: '2026-03-01 ~ 2026-03-31', remaining: 999, total: 500, location: '온라인 비대면' },
        { round: '4차', title: '스마트공장 구축 및 추진실무 - MES 구축', period: '2026-04-01 ~ 2026-04-30', remaining: 999, total: 500, location: '온라인 비대면' },
      ],
      itemSchema: [
        { name: 'round', label: '차수', type: 'text', required: false, defaultValue: '' },
        { name: 'title', label: '과정명', type: 'text', required: false, defaultValue: '' },
        { name: 'period', label: '기간', type: 'text', required: false, defaultValue: '' },
        { name: 'remaining', label: '잔여석', type: 'number', required: false, defaultValue: 0 },
        { name: 'total', label: '정원', type: 'number', required: false, defaultValue: 0 },
        { name: 'location', label: '장소', type: 'text', required: false, defaultValue: '' },
      ],
    },
    { name: 'selectedIndex', label: '선택된 차수 인덱스', type: 'number', required: false, defaultValue: 1 },
    { name: 'buttonText', label: '버튼 텍스트', type: 'text', required: false, defaultValue: '수강신청' },
  ],
  component: LxpEnrollmentSidebar,
});
