import { registry } from '@/entities/component-registry';
import { LxpScheduleList } from './LxpScheduleList';

registry.register({
  id: 'lxp-schedule-list',
  name: 'LXP 교육일정 목록',
  category: 'content',
  description: '교육일정 차수별 카드 (펼치기/접기, 상세정보)',
  thumbnail: '/thumbnails/lxp-schedule-list.png',
  importPath: '@/components/lxp-schedule-list',
  exportName: 'LxpScheduleList',
  props: [
    {
      name: 'schedules',
      label: '교육일정 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { round: '1차수', title: '스마트제조를 위한 스마트공장 구축', period: '2026-01-01 ~ 2026-01-31', enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59', remaining: 7, total: 500, location: '온라인 비대면', duration: '2시간 33분' },
        { round: '2차수', title: '스마트공장 구축 및 추진실무 - MES 구축', period: '2026-02-01 ~ 2026-02-28', enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59', remaining: 7, total: 500, location: '온라인 비대면', duration: '2시간 33분', instructor: '현대리 사외강사', fee: '1인당 50,000원' },
        { round: '3차수', title: '스마트공장 구축 및 추진실무', period: '2026-03-01 ~ 2026-03-31', enrollPeriod: '26-01-15 10:00 ~ 26-01-14 23:59', remaining: 7, total: 500, location: '온라인 비대면', duration: '2시간 33분' },
      ],
      itemSchema: [
        { name: 'round', label: '차수', type: 'text', required: false, defaultValue: '' },
        { name: 'title', label: '과정명', type: 'text', required: false, defaultValue: '' },
        { name: 'period', label: '교육기간', type: 'text', required: false, defaultValue: '' },
        { name: 'enrollPeriod', label: '수강신청기간', type: 'text', required: false, defaultValue: '' },
        { name: 'remaining', label: '잔여석', type: 'number', required: false, defaultValue: 0 },
        { name: 'total', label: '정원', type: 'number', required: false, defaultValue: 0 },
        { name: 'location', label: '장소', type: 'text', required: false, defaultValue: '' },
        { name: 'duration', label: '학습시간', type: 'text', required: false, defaultValue: '' },
        { name: 'instructor', label: '강사', type: 'text', required: false, defaultValue: '' },
        { name: 'fee', label: '교육비', type: 'text', required: false, defaultValue: '' },
      ],
    },
  ],
  component: LxpScheduleList,
});
