import { ArtStyle } from '@/types/manga';

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'shonen',
    label: '少年漫画',
    labelEn: 'Shonen',
    description: '力強い線、ダイナミックな構図',
  },
  {
    id: 'shoujo',
    label: '少女漫画',
    labelEn: 'Shoujo',
    description: '繊細な線、花やキラキラ装飾',
  },
  {
    id: 'gag',
    label: 'ギャグ',
    labelEn: 'Gag',
    description: 'デフォルメ強め、コミカル表現',
  },
  {
    id: 'seinen',
    label: '青年漫画',
    labelEn: 'Seinen',
    description: 'リアル寄り、細密描写',
  },
  {
    id: 'chibi',
    label: 'ちび',
    labelEn: 'Chibi',
    description: '2〜3頭身、かわいいデフォルメ',
  },
];

export const DEFAULT_ART_STYLE_ID = 'shonen' as const;
