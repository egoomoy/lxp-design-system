import { registry } from '@/entities/component-registry';
import { LxpCourseHeader } from './LxpCourseHeader';

registry.register({
  id: 'lxp-course-header',
  name: 'LXP 과정 헤더',
  category: 'hero',
  description: '과정 상세 상단 헤더 (제목, 뱃지, 통계, 썸네일, 채널)',
  thumbnail: '/thumbnails/lxp-course-header.png',
  importPath: '@/components/lxp-course-header',
  exportName: 'LxpCourseHeader',
  props: [
    { name: 'title', label: '과정 제목', type: 'text', required: true, defaultValue: '스마트제조를 위한 스마트공장 구축 및 추진실무' },
    { name: 'learningType', label: '학습 유형', type: 'text', required: false, defaultValue: '온라인' },
    { name: 'duration', label: '학습 시간', type: 'text', required: false, defaultValue: '12시간' },
    { name: 'rating', label: '평점', type: 'number', required: false, defaultValue: 4.2 },
    { name: 'views', label: '조회수', type: 'number', required: false, defaultValue: 78800 },
    { name: 'likes', label: '좋아요 수', type: 'number', required: false, defaultValue: 26300 },
    {
      name: 'badges',
      label: '뱃지 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { label: '집합', color: 'blue' },
        { label: 'Hot', color: 'red' },
        { label: '한국어 외 16', color: 'purple' },
      ],
      itemSchema: [
        { name: 'label', label: '뱃지명', type: 'text', required: false, defaultValue: '' },
        { name: 'color', label: '색상', type: 'select', required: false, defaultValue: 'blue', options: [{ label: '파랑', value: 'blue' }, { label: '빨강', value: 'red' }, { label: '보라', value: 'purple' }] },
      ],
    },
    { name: 'channelName', label: '채널/운영자', type: 'text', required: false, defaultValue: '현대오토에버' },
    { name: 'thumbnail', label: '썸네일 URL', type: 'image', required: false, defaultValue: '' },
  ],
  component: LxpCourseHeader,
});
