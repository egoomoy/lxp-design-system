import { registry } from '@/entities/component-registry';
import { LxpToastPopup } from './LxpToastPopup';

registry.register({
  id: 'lxp-toast-popup',
  name: 'LXP 토스트 팝업',
  category: 'feedback',
  description: '토스트 팝업 알림 메시지',
  thumbnail: '/thumbnails/lxp-toast-popup.png',
  importPath: '@/components/lxp-toast-popup',
  exportName: 'LxpToastPopup',
  props: [
    { name: 'message', label: '메시지', type: 'text', required: false, defaultValue: '토스트팝업 안내 문구가 노출됩니다.' },
    {
      name: 'variant',
      label: '타입',
      type: 'select',
      required: false,
      defaultValue: 'info',
      options: [
        { label: 'Info', value: 'info' },
        { label: 'Success', value: 'success' },
        { label: 'Error', value: 'error' },
      ],
    },
  ],
  component: LxpToastPopup,
});
