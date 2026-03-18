import { registry } from '@/entities/component-registry';
import { Newsletter } from './Newsletter';

registry.register({
  id: 'newsletter',
  name: '뉴스레터',
  category: 'general',
  description: '이메일 뉴스레터 구독 폼 컴포넌트',
  thumbnail: '/thumbnails/newsletter.png',
  importPath: '@/components/newsletter',
  exportName: 'Newsletter',
  props: [
    {
      name: 'title',
      label: '제목',
      type: 'text',
      required: false,
      defaultValue: '뉴스레터 구독',
    },
    {
      name: 'description',
      label: '설명',
      type: 'text',
      required: false,
      defaultValue: '최신 강의 소식을 받아보세요',
    },
    {
      name: 'buttonText',
      label: '버튼 텍스트',
      type: 'text',
      required: false,
      defaultValue: '구독',
    },
  ],
  component: Newsletter,
});
