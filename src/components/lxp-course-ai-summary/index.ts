import { registry } from '@/entities/component-registry';
import { LxpCourseAiSummary } from './LxpCourseAiSummary';

registry.register({
  id: 'lxp-course-ai-summary',
  name: 'LXP AI 과정 요약',
  category: 'content',
  description: 'AI가 생성한 과정 핵심내용 요약 + 키워드 칩',
  thumbnail: '/thumbnails/lxp-course-ai-summary.png',
  importPath: '@/components/lxp-course-ai-summary',
  exportName: 'LxpCourseAiSummary',
  props: [
    { name: 'title', label: '제목', type: 'text', required: false, defaultValue: 'AI 핵심내용' },
    { name: 'summary', label: '요약 텍스트', type: 'text', required: false, defaultValue: '이 과정은 스마트 제조 환경에서의 스마트공장 구축 및 추진 실무에 대해 다루며, MES 시스템 구축과 데이터 기반 의사결정 역량을 키울 수 있습니다.' },
    {
      name: 'keywords',
      label: '키워드 목록',
      type: 'array',
      required: false,
      defaultValue: ['스마트제조 개론', '공장 자동화', 'MES 시스템 구축', '데이터 분석 실무', '품질관리 혁신', 'IoT 활용', '생산성 향상 전략', '디지털 트랜스포메이션'],
      itemSchema: [{ name: 'label', label: '키워드', type: 'text', required: false, defaultValue: '' }],
    },
  ],
  component: LxpCourseAiSummary,
});
