'use strict';
// 數字讀音取自教育部《臺灣客家語常用詞辭典》。上標為調值，非數量。
const Shike = {
  accents: { sixian: '四縣腔', hailu: '海陸腔' },
  numbers: [
    { han: '零', sixian: 'lang¹¹', hailu: 'lang⁵⁵' },
    { han: '一', sixian: 'id²', hailu: 'rhid⁵' },
    { han: '二', sixian: 'ngi⁵⁵', hailu: 'ngi³³' },
    { han: '三', sixian: 'sam²⁴', hailu: 'sam⁵³' },
    { han: '四', sixian: 'xi⁵⁵', hailu: 'si¹¹' },
    { han: '五', sixian: 'ng³¹', hailu: 'ng²⁴' },
    { han: '六', sixian: 'liug²', hailu: 'liug⁵' },
    { han: '七', sixian: 'qid²', hailu: 'cid⁵' },
    { han: '八', sixian: 'bad²', hailu: 'bad⁵' },
    { han: '九', sixian: 'giu³¹', hailu: 'giu²⁴' }
  ],
  // 田園主題的單音節示例，id 為教育部《臺灣客語辭典》的詞條序號。
  sounds: [
    { han: '山', sixian: 'san²⁴', hailu: 'san⁵³', id: 14226 },
    { han: '水', sixian: 'sui³¹', hailu: 'shui²⁴', id: 15082 },
    { han: '田', sixian: 'tien¹¹', hailu: 'tien⁵⁵', id: 15519 }
  ],
  // 教育部《臺灣客語辭典》完整原音，來源及授權見 assets/audio/SOURCES.txt。
  recordings: {
    sixian: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    hailu:  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  },
  audioPath(accent, n) {
    return this.recordings[accent].includes(n) ? 'assets/audio/' + accent + '/' + n + '.mp3' : '';
  },
  // 尚未指定收件信箱時，表單只提供本機預覽、複製及下載。
  contactEmail: ''
};
