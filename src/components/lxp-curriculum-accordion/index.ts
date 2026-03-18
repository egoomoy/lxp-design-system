import { registry } from '@/entities/component-registry';
import { LxpCurriculumAccordion } from './LxpCurriculumAccordion';

registry.register({
  id: 'lxp-curriculum-accordion',
  name: 'LXP 커리큘럼 아코디언',
  category: 'content',
  description: '과정 커리큘럼 아코디언 (섹션별 VOD 강의 목록)',
  thumbnail: '/thumbnails/lxp-curriculum-accordion.png',
  importPath: '@/components/lxp-curriculum-accordion',
  exportName: 'LxpCurriculumAccordion',
  props: [
    {
      name: 'sections',
      label: '커리큘럼 섹션',
      type: 'array',
      required: false,
      defaultValue: [
        {
          title: '업무자동화에 파이썬이 필요한 이유',
          duration: '33시간 30분',
          lessons: [
            { title: '1. 현업사례로 보는 업무자동화', type: '동영상', duration: '10:05' },
            { title: '2. 파이썬 설치 및 환경설정', type: '동영상', duration: '01:55' },
            { title: '3. 기본 문법 이해하기', type: '동영상', duration: '09:30' },
          ],
        },
      ],
    },
  ],
  component: LxpCurriculumAccordion,
});
