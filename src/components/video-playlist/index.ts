import { registry } from '@/entities/component-registry';
import { VideoPlaylist } from './VideoPlaylist';

registry.register({
  id: 'video-playlist',
  name: '비디오 재생목록',
  category: 'media',
  description: '강의 영상 목록을 표시하는 재생목록 컴포넌트',
  thumbnail: '/thumbnails/video-playlist.png',
  importPath: '@/components/video-playlist',
  exportName: 'VideoPlaylist',
  props: [
    {
      name: 'title',
      label: '재생목록 제목',
      type: 'text',
      required: false,
      defaultValue: '재생목록',
    },
    {
      name: 'videos',
      label: '영상 목록',
      type: 'array',
      required: false,
      defaultValue: [
        { title: '1강 소개', duration: '05:30' },
        { title: '2강 기초', duration: '12:00' },
        { title: '3강 심화', duration: '18:45' },
      ],
    },
  ],
  component: VideoPlaylist,
});
