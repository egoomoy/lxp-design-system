import { registry } from '@/entities/component-registry';
import { LxpChannelInfo } from './LxpChannelInfo';

registry.register({
  id: 'lxp-channel-info',
  name: 'LXP 운영자 정보',
  category: 'content',
  description: '과정 운영자/채널 프로필 카드',
  thumbnail: '/thumbnails/lxp-channel-info.png',
  importPath: '@/components/lxp-channel-info',
  exportName: 'LxpChannelInfo',
  props: [
    { name: 'name', label: '운영자명', type: 'text', required: true, defaultValue: '운영자명' },
    { name: 'organization', label: '소속 기관', type: 'text', required: false, defaultValue: '' },
    { name: 'avatar', label: '프로필 이미지', type: 'image', required: false, defaultValue: '' },
    { name: 'email', label: '이메일', type: 'text', required: false, defaultValue: '' },
    { name: 'phone', label: '전화번호', type: 'text', required: false, defaultValue: '' },
  ],
  component: LxpChannelInfo,
});
