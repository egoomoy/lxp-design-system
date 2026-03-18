import { registry } from '@/entities/component-registry';
import { LxpEnrollmentSidebar } from './LxpEnrollmentSidebar';

registry.register({
  id: 'lxp-enrollment-sidebar',
  name: 'LXP 수강신청 사이드바',
  category: 'content',
  description: '수강신청 차수 목록 + 신청 버튼 사이드바',
  thumbnail: '/thumbnails/lxp-enrollment-sidebar.png',
  importPath: '@/components/lxp-enrollment-sidebar',
  exportName: 'LxpEnrollmentSidebar',
  props: [
    { name: 'title', label: '사이드바 제목', type: 'text', required: false, defaultValue: '수강신청' },
    {
      name: 'sessions',
      label: '차수 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { round: '1차', title: '스마트공장 구축 실무', period: '2026-01-01 ~ 2026-01-31', remaining: 7, total: 500, location: '온라인 비대면' },
        { round: '2차', title: '스마트공장 구축 심화', period: '2026-02-01 ~ 2026-02-28', remaining: 15, total: 500, location: '온라인 비대면' },
      ],
    },
  ],
  component: LxpEnrollmentSidebar,
});
