import { registry } from '@/entities/component-registry';
import { ImageGallery } from './ImageGallery';

registry.register({
  id: 'image-gallery',
  name: '이미지 갤러리',
  category: 'media',
  description: '이미지를 그리드 형태로 표시하는 갤러리 컴포넌트',
  thumbnail: '/thumbnails/image-gallery.png',
  importPath: '@/components/image-gallery',
  exportName: 'ImageGallery',
  props: [
    {
      name: 'images',
      label: '이미지 목록',
      type: 'array',
      required: false,
      defaultValue: [],
    },
    {
      name: 'columns',
      label: '열 수',
      type: 'number',
      required: false,
      defaultValue: 3,
    },
    {
      name: 'title',
      label: '갤러리 제목',
      type: 'text',
      required: false,
      defaultValue: '갤러리',
    },
  ],
  component: ImageGallery,
});
