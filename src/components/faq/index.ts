import { registry } from '@/entities/component-registry';
import { FAQ } from './FAQ';

registry.register({
  id: 'faq',
  name: '자주 묻는 질문',
  category: 'feedback',
  description: '자주 묻는 질문과 답변을 아코디언 형태로 표시하는 컴포넌트',
  thumbnail: '/thumbnails/faq.png',
  importPath: '@/components/faq',
  exportName: 'FAQ',
  props: [
    {
      name: 'items',
      label: 'FAQ 항목',
      type: 'array',
      required: false,
      defaultValue: [
        { question: '수강 기간은 어떻게 되나요?', answer: '무제한으로 수강하실 수 있습니다.' },
        { question: '환불 가능한가요?', answer: '수강 후 7일 이내 환불 가능합니다.' },
      ],
    },
  ],
  component: FAQ,
});
