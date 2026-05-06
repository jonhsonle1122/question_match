/**
 * Cấu hình levels — đồng bộ với game frontend (có thể fetch từ GET /api/levels).
 *
 * Yêu cầu hiện tại: seed 10 câu hỏi.
 * Frontend hiện tại đang có 3 vòng theo thiết kế, nhưng API sẽ trả về toàn bộ levels đã seed.
 */
const LEVELS = [
  // ===================== Nhà bếp (4 levels) =====================
  {
    theme: 'Nhà bếp',
    instruction: 'Ghép mỗi chiếc bát với đúng chiếc thìa!',
    leftCaption: 'Bát',
    rightCaption: 'Thìa',
    pairs: [
      { emojiLeft: '🥣', emojiRight: '🥄', left: 'Bát 1', right: 'Thìa 1' },
      { emojiLeft: '🥣', emojiRight: '🥄', left: 'Bát 2', right: 'Thìa 2' },
      { emojiLeft: '🥣', emojiRight: '🥄', left: 'Bát 3', right: 'Thìa 3' },
      { emojiLeft: '🥣', emojiRight: '🥄', left: 'Bát 4', right: 'Thìa 4' }
    ]
  },
  {
    theme: 'Nhà bếp',
    instruction: 'Bát nào thìa đó nha!',
    leftCaption: 'Bát',
    rightCaption: 'Thìa',
    pairs: [
      { emojiLeft: '🍲', emojiRight: '🥄', left: 'Bát 1', right: 'Thìa 1' },
      { emojiLeft: '🍲', emojiRight: '🥄', left: 'Bát 2', right: 'Thìa 2' },
      { emojiLeft: '🍲', emojiRight: '🥄', left: 'Bát 3', right: 'Thìa 3' },
      { emojiLeft: '🍲', emojiRight: '🥄', left: 'Bát 4', right: 'Thìa 4' }
    ]
  },
  {
    theme: 'Nhà bếp',
    instruction: 'Ghép bát ăn ngon với thìa xinh!',
    leftCaption: 'Bát',
    rightCaption: 'Thìa',
    pairs: [
      { emojiLeft: '🥗', emojiRight: '🥄', left: 'Bát 1', right: 'Thìa 1' },
      { emojiLeft: '🥗', emojiRight: '🥄', left: 'Bát 2', right: 'Thìa 2' },
      { emojiLeft: '🥗', emojiRight: '🥄', left: 'Bát 3', right: 'Thìa 3' },
      { emojiLeft: '🥗', emojiRight: '🥄', left: 'Bát 4', right: 'Thìa 4' }
    ]
  },
  {
    theme: 'Nhà bếp',
    instruction: 'Tìm thìa phù hợp cho từng bát!',
    leftCaption: 'Bát',
    rightCaption: 'Thìa',
    pairs: [
      { emojiLeft: '🍜', emojiRight: '🥄', left: 'Bát 1', right: 'Thìa 1' },
      { emojiLeft: '🍜', emojiRight: '🥄', left: 'Bát 2', right: 'Thìa 2' },
      { emojiLeft: '🍜', emojiRight: '🥄', left: 'Bát 3', right: 'Thìa 3' },
      { emojiLeft: '🍜', emojiRight: '🥄', left: 'Bát 4', right: 'Thìa 4' }
    ]
  },

  // ===================== Thiên nhiên (3 levels) =====================
  {
    theme: 'Thiên nhiên',
    instruction: 'Mỗi chú thỏ cần một củ cà rốt!',
    leftCaption: 'Thỏ',
    rightCaption: 'Cà rốt',
    pairs: [
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ trắng', right: 'Cà rốt 1' },
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ xám', right: 'Cà rốt 2' },
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ nhỏ', right: 'Cà rốt 3' },
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ tinh nghịch', right: 'Cà rốt 4' }
    ]
  },
  {
    theme: 'Thiên nhiên',
    instruction: 'Ghép thỏ với cà rốt thật đúng nha!',
    leftCaption: 'Thỏ',
    rightCaption: 'Cà rốt',
    pairs: [
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ nâu', right: 'Cà rốt 1' },
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ bông', right: 'Cà rốt 2' },
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ nhanh nhẹn', right: 'Cà rốt 3' },
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ vui vẻ', right: 'Cà rốt 4' }
    ]
  },
  {
    theme: 'Thiên nhiên',
    instruction: 'Bạn thỏ nào ăn cà rốt đó!',
    leftCaption: 'Thỏ',
    rightCaption: 'Cà rốt',
    pairs: [
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ 1', right: 'Cà rốt 1' },
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ 2', right: 'Cà rốt 2' },
      { emojiLeft: '🐰', emojiRight: '🥕', left: 'Thỏ 3', right: 'Cà rốt 3' },
      { emojiLeft: '🐇', emojiRight: '🥕', left: 'Thỏ 4', right: 'Cà rốt 4' }
    ]
  },

  // ===================== Trường học (3 levels) =====================
  {
    theme: 'Trường học',
    instruction: 'Mỗi bút chì có một cục tẩy riêng!',
    leftCaption: 'Bút chì',
    rightCaption: 'Tẩy',
    pairs: [
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 1', right: 'Tẩy 1' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 2', right: 'Tẩy 2' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 3', right: 'Tẩy 3' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 4', right: 'Tẩy 4' }
    ]
  },
  {
    theme: 'Trường học',
    instruction: 'Ghép đúng bút chì với tẩy của mình nhé!',
    leftCaption: 'Bút chì',
    rightCaption: 'Tẩy',
    pairs: [
      { emojiLeft: '🖊️', emojiRight: '🧽', left: 'Bút 1', right: 'Tẩy 1' },
      { emojiLeft: '🖊️', emojiRight: '🧽', left: 'Bút 2', right: 'Tẩy 2' },
      { emojiLeft: '🖊️', emojiRight: '🧽', left: 'Bút 3', right: 'Tẩy 3' },
      { emojiLeft: '🖊️', emojiRight: '🧽', left: 'Bút 4', right: 'Tẩy 4' }
    ]
  },
  {
    theme: 'Trường học',
    instruction: 'Tìm tẩy cho từng bút chì!',
    leftCaption: 'Bút chì',
    rightCaption: 'Tẩy',
    pairs: [
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 1', right: 'Tẩy 1' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 2', right: 'Tẩy 2' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 3', right: 'Tẩy 3' },
      { emojiLeft: '✏️', emojiRight: '🧽', left: 'Bút 4', right: 'Tẩy 4' }
    ]
  }
];

module.exports = { LEVELS };
