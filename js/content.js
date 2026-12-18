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
  // 有授權的錄音放到 assets/audio/腔調/數字.mp3，再填入可用數字，如 [0, 1, 2]。
  recordings: { sixian: [], hailu: [] },
  audioPath(accent, n) {
    return this.recordings[accent].includes(n) ? 'assets/audio/' + accent + '/' + n + '.mp3' : '';
  },
  // 尚未指定收件信箱時，表單只提供本機預覽、複製及下載。
  contactEmail: ''
};
