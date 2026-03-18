import { registry } from '@/entities/component-registry';
import { VideoPlayer } from './VideoPlayer';

registry.register({
  id: 'video-player',
  name: '비디오 플레이어',
  category: 'media',
  description: '강의 영상을 재생하는 비디오 플레이어 컴포넌트',
  thumbnail: '/thumbnails/video-player.png',
  importPath: '@/components/video-player',
  exportName: 'VideoPlayer',
  props: [
    {
      name: 'title',
      label: '영상 제목',
      type: 'text',
      required: false,
      defaultValue: '강의 영상',
    },
    {
      name: 'thumbnail',
      label: '썸네일 이미지',
      type: 'image',
      required: false,
      defaultValue: '',
    },
    {
      name: 'duration',
      label: '재생 시간',
      type: 'text',
      required: false,
      defaultValue: '00:00',
    },
  ],
  component: VideoPlayer,
});
