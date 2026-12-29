/* ==========================================================================
   Kimetsu no Yaiba: Vô Hạn Thành — Phần 3, Phần 4 & Đếm Ngược Tới Bình Minh
   4K 60FPS Sakuga Interactive Anime Script, Shot Cuts & Choreography Data
   ========================================================================== */

window.ANIME_ACTS = [
  {
    id: 'part3',
    label: 'Phần 3',
    shortName: 'Thượng Huyền Nhất',
    kanji: '参ノ章 · 紅月の剣士',
    title: 'PHẦN 3: ÁNH TRĂNG HUYẾT LỆ',
    subtitle: 'Đại chiến Thượng Huyền Nhất Kokushibo — Kiếm kỹ ngàn năm và lòng quả cảm chạm trán giữa Vô Hạn Thành.',
    startSceneIndex: 0
  },
  {
    id: 'part4',
    label: 'Phần 4',
    shortName: 'Muzan Thức Tỉnh',
    kanji: '肆ノ章 · 無限城崩壊',
    title: 'PHẦN 4: VÔ HẠN THÀNH SỤP ĐỔ',
    subtitle: 'Quỷ Vương Kibutsuji Muzan phá kén hồi sinh. Pháo đài vô tận trồi lên mặt đất — cuộc tổng lực của các Trụ Cột bắt đầu!',
    startSceneIndex: 5
  },
  {
    id: 'finale',
    label: 'Hồi Kết',
    shortName: 'Đếm Ngược Bình Minh',
    kanji: '終ノ章 · 夜明けのカウントダウン',
    title: 'HỒI KẾT: ĐẾM NGƯỢC TỚI BÌNH MINH',
    subtitle: 'Thức Thứ 13 Hơi Thở Mặt Trời, bốn tầng độc dược Tamayo và ánh dương thiêu rụi ác mộng ngàn năm.',
    startSceneIndex: 9
  }
];

window.ANIME_SCENES = [
  /* ===================== PHẦN 3: KOKUSHIBO ===================== */
  {
    id: 'scene-01',
    actId: 'part3',
    actLabel: 'Phần 3 · Cảnh 1',
    title: 'Lâu Đài Vô Hạn & Sát Khí Tuyệt Đối',
    image: 'assets/scenes/scene_01.jpg',
    vfx: 'moon',
    mood: 'tense',
    countdown: null,
    speedlines: false,
    techniqueButtonLabel: 'Hơi Thở Sương Mù',
    techniqueBurst: 'moon',
    kanji: '霞',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Vô Hạn Thành · Tầng Sâu Nhất',
        accent: '#dca850',
        sfx: 'wind',
        shot: { sx: 0.5, sy: 0.5, zoomFrom: 1.02, zoomTo: 1.12, tilt: 0 },
        text: 'Giữa mê cung gỗ vô tận đảo lộn trọng lực, tiếng đàn tỳ bà vang vọng từng hồi lạnh lẽo. Hà Trụ Tokito Muichiro bước vào đại sảnh im ắng đến rợn người...'
      },
      {
        speaker: 'Thượng Huyền Nhất · Kokushibo',
        role: 'Thập Nhị Quỷ Nguyệt · Đệ Nhất',
        accent: '#a855f7',
        sfx: 'slash',
        impact: true,
        impactFrames: true,
        kanji: '壱',
        shot: { sx: 0.72, sy: 0.32, zoomFrom: 1.48, zoomTo: 1.62, tilt: -1.4 },
        text: '«Ngươi mang dòng máu của ta... hậu duệ mang họ Tokito. Thật thú vị, một đứa trẻ mười bốn tuổi đã trở thành Trụ Cột.»'
      },
      {
        speaker: 'Hà Trụ · Tokito Muichiro',
        role: 'Hơi Thở Của Sương Mù',
        accent: '#38bdf8',
        sfx: 'slash',
        impact: true,
        kanji: '霞',
        shot: { sx: 0.28, sy: 0.44, zoomFrom: 1.38, zoomTo: 1.54, tilt: 1.2 },
        technique: 'Hơi Thở Của Sương Mù — Thức Thứ 7: Lung',
        text: '«Áp lực này... không giống bất kỳ con quỷ nào mình từng gặp! Nhưng mình không được chùn bước — tiến lên!»'
      }
    ]
  },
  {
    id: 'scene-02',
    actId: 'part3',
    actLabel: 'Phần 3 · Cảnh 2',
    title: 'Hơi Thở Mặt Trăng & Cơn Bão Phong Trụ',
    image: 'assets/scenes/scene_02.jpg',
    vfx: 'wind_moon',
    mood: 'battle',
    countdown: null,
    speedlines: true,
    techniqueButtonLabel: 'Phong · Nguyệt Va Chạm',
    techniqueBurst: 'wind_moon',
    kanji: '風',
    beats: [
      {
        speaker: 'Phong Trụ · Shinazugawa Sanemi',
        role: 'Hơi Thở Của Gió',
        accent: '#3fb984',
        sfx: 'wind',
        impact: true,
        impactFrames: true,
        kanji: '風',
        shot: { sx: 0.34, sy: 0.48, zoomFrom: 1.32, zoomTo: 1.48, tilt: -2.0 },
        technique: 'Hơi Thở Của Gió — Thức Thứ 8: Sơ Liệt Phong Trảm',
        text: '«Đừng hòng động tới thằng nhóc đó, con quỷ sáu mắt kia! Máu Hiếm của ta sẽ khiến ngươi say mèm trước khi ta băm nát ngươi ra!»'
      },
      {
        speaker: 'Thượng Huyền Nhất · Kokushibo',
        role: 'Hơi Thở Của Mặt Trăng',
        accent: '#c92a31',
        sfx: 'moon',
        impact: true,
        impactFrames: true,
        kanji: '月',
        shot: { sx: 0.68, sy: 0.42, zoomFrom: 1.36, zoomTo: 1.55, tilt: 2.2 },
        technique: 'Hơi Thở Của Mặt Trăng — Thức Thứ 6: Trường Dạ Cô Nguyệt · Vô Gián',
        text: '«Phong Trụ... kiếm kỹ rèn luyện tới đỉnh cao đấy. Nhưng trước hàng trăm lưỡi trăng khuyết hỗn loạn này, gió của ngươi sẽ bị xé tan!»'
      },
      {
        speaker: 'Phong Trụ · Shinazugawa Sanemi',
        role: 'Hơi Thở Của Gió',
        accent: '#3fb984',
        sfx: 'slash',
        impact: true,
        kanji: '斬',
        shot: { sx: 0.5, sy: 0.48, zoomFrom: 1.24, zoomTo: 1.06, tilt: 0 },
        text: '«Từng nhát chém đều sinh ra vô số vầng trăng nhỏ thay đổi quỹ đạo! Càng mạnh thì càng tốt — tao sẽ không gục trước khi bảo vệ được Genya!»'
      }
    ]
  },
  {
    id: 'scene-03',
    actId: 'part3',
    actLabel: 'Phần 3 · Cảnh 3',
    title: 'Nham Trụ Gyomei & Thế Giới Xuyên Thấu',
    image: 'assets/scenes/scene_03.jpg',
    vfx: 'transparent_chain',
    mood: 'battle',
    countdown: null,
    speedlines: true,
    techniqueButtonLabel: 'Thế Giới Xuyên Thấu',
    techniqueBurst: 'transparent_chain',
    kanji: '岩',
    beats: [
      {
        speaker: 'Nham Trụ · Himejima Gyomei',
        role: 'Hơi Thở Của Đá · Mạnh Nhất Sát Quỷ Đoàn',
        accent: '#dca850',
        sfx: 'quake',
        impact: true,
        impactFrames: true,
        kanji: '岩',
        shot: { sx: 0.66, sy: 0.42, zoomFrom: 1.35, zoomTo: 1.52, tilt: 1.8 },
        technique: 'Hơi Thở Của Đá — Thức Thứ 5: Ngõa Luân Hình Bộ',
        text: '«Nam mô A Di Đà Phật... Ngươi đã sống quá lâu trong bóng tối rồi, Thượng Huyền Nhất. Hãy để tiếng xích sắt này phá tan mọi ảo vọng của ngươi!»'
      },
      {
        speaker: 'Thượng Huyền Nhất · Kokushibo',
        role: 'Thập Nhị Quỷ Nguyệt · Đệ Nhất',
        accent: '#a855f7',
        sfx: 'moon',
        shot: { sx: 0.28, sy: 0.52, zoomFrom: 1.4, zoomTo: 1.54, tilt: -1.5 },
        text: '«Tuyệt diệu! Ba trăm năm qua chưa từng có kiếm sĩ nào đạt tới thể trạng cực hạn như ngươi... Cả hai Trụ Cột đều đã thức tỉnh Ấn Diệt Quỷ và Thế Giới Xuyên Thấu!»'
      },
      {
        speaker: 'Nham Trụ · Himejima Gyomei',
        role: 'Hơi Thở Của Đá',
        accent: '#dca850',
        sfx: 'slash',
        impact: true,
        kanji: '透',
        shot: { sx: 0.5, sy: 0.46, zoomFrom: 1.18, zoomTo: 1.04, tilt: 0 },
        text: '«Sanemi, Tokito, Genya! Hợp lực vào khoảnh khắc này — chỉ cần một giây sơ hở thôi, chúng ta sẽ chém đứt cổ hắn!»'
      }
    ]
  },
  {
    id: 'scene-04',
    actId: 'part3',
    actLabel: 'Phần 3 · Cảnh 4',
    title: 'Hách Đao Đỏ Rực & Kết Liễu Thượng Huyền Nhất',
    image: 'assets/scenes/scene_04.jpg',
    vfx: 'crimson_blade',
    mood: 'climax',
    countdown: null,
    speedlines: true,
    techniqueButtonLabel: 'Bùng Cháy Hách Đao',
    techniqueBurst: 'crimson_blade',
    kanji: '赫',
    beats: [
      {
        speaker: 'Hà Trụ · Tokito Muichiro',
        role: 'Thức Tỉnh Hách Đao Đỏ Rực',
        accent: '#ef4444',
        sfx: 'fire',
        impact: true,
        impactFrames: true,
        kanji: '赫',
        shot: { sx: 0.56, sy: 0.5, zoomFrom: 1.38, zoomTo: 1.58, tilt: -2.2 },
        technique: 'Hách Đao · Lưỡi Kiếm Đỏ Rực Thiêu Đốt Tế Bào Quỷ',
        text: '«Kể cả mất đi cánh tay hay sinh mạng... mình nhất định không buông kiếm! Hãy cháy rực lên, Nhật Luân Kiếm — ngăn hắn tái sinh!!»'
      },
      {
        speaker: 'Shinazugawa Genya',
        role: 'Huyết Quỷ Thuật · Huyết Mộc Trói Hồn',
        accent: '#c92a31',
        sfx: 'quake',
        impact: true,
        kanji: '血',
        shot: { sx: 0.4, sy: 0.48, zoomFrom: 1.32, zoomTo: 1.48, tilt: 1.6 },
        text: '«Viên đạn cuối cùng từ chính thanh kiếm của ngươi! Rễ cây huyết mộc — hút cạn máu và giữ chặt lấy hắn đi! Anh hai, chém đi!!»'
      },
      {
        speaker: 'Gyomei & Sanemi',
        role: 'Hợp Kích Hách Đao Tuyệt Đối',
        accent: '#f3d28e',
        sfx: 'slash',
        impact: true,
        impactFrames: true,
        kanji: '斬',
        shot: { sx: 0.5, sy: 0.46, zoomFrom: 1.28, zoomTo: 1.04, tilt: 0 },
        technique: 'Liên Kích Hách Đao — Trảm Nguyệt Đoạn Thủ',
        text: '«RÈN ĐỎ LƯỠI KIẾM!! ĐI CHẾT ĐI, THƯỢNG HUYỀN NHẤT!!»'
      }
    ]
  },
  {
    id: 'scene-05',
    actId: 'part3',
    actLabel: 'Phần 3 · Cảnh 5',
    title: 'Khúc Bi Tráng Dưới Ánh Trăng',
    image: 'assets/scenes/scene_05.jpg',
    vfx: 'moon_ash',
    mood: 'tragic',
    countdown: null,
    speedlines: false,
    techniqueButtonLabel: 'Ánh Trăng Tưởng Niệm',
    techniqueBurst: 'moon_ash',
    kanji: '涙',
    beats: [
      {
        speaker: 'Thượng Huyền Nhất · Kokushibo',
        role: 'Ký Ức Cuối Cùng Về Yoriichi',
        accent: '#a59b8e',
        sfx: 'chime',
        shot: { sx: 0.65, sy: 0.72, zoomFrom: 1.22, zoomTo: 1.32, tilt: 0 },
        text: '«Hình hài gớm ghiếc phản chiếu trên lưỡi kiếm kia... chính là ta sao? Ta đã vứt bỏ tất cả để mạnh nhất... Vậy mà trong tay vẫn giữ cây sáo gãy của Yoriichi...»'
      },
      {
        speaker: 'Phong Trụ · Shinazugawa Sanemi',
        role: 'Giọt Nước Mắt Của Người Anh',
        accent: '#3fb984',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.44, zoomFrom: 1.34, zoomTo: 1.46, tilt: 0 },
        text: '«Đừng biến mất mà, Genya! Làm ơn đừng bỏ anh lại một mình! Anh chỉ muốn em sống bình yên, lập gia đình và sống tới già thôi mà... GENYA!!»'
      },
      {
        speaker: 'Shinazugawa Genya',
        role: 'Lời Trăn Trối Trước Khi Hóa Tro',
        accent: '#f3d28e',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.5, zoomFrom: 1.18, zoomTo: 1.02, tilt: 0 },
        text: '«Anh hai... anh là người anh dịu dàng nhất trên đời. Cảm ơn anh đã luôn bảo vệ em...» — Muichiro cũng khẽ mỉm cười, gặp lại người anh song sinh Yuichiro nơi bên kia ánh sáng.'
      }
    ]
  },

  /* ===================== PHẦN 4: MUZAN & SỤP ĐỔ VÔ HẠN THÀNH ===================== */
  {
    id: 'scene-06',
    actId: 'part4',
    actLabel: 'Phần 4 · Cảnh 6',
    title: 'Kén Thịt Nứt Vỡ: Quỷ Vương Muzan Tái Sinh',
    image: 'assets/scenes/scene_06.jpg',
    vfx: 'muzan_whip',
    mood: 'horror',
    countdown: '01:30',
    speedlines: true,
    techniqueButtonLabel: 'Sát Khí Quỷ Vương',
    techniqueBurst: 'muzan_whip',
    kanji: '鬼',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Đếm Ngược Tới Bình Minh: 1 Giờ 30 Phút',
        accent: '#c92a31',
        sfx: 'heartbeat',
        shot: { sx: 0.5, sy: 0.62, zoomFrom: 1.24, zoomTo: 1.1, tilt: 0 },
        text: 'Thượng Huyền Tam, Nhị và Nhất lần lượt ngã xuống. Thế nhưng ở trung tâm pháo đài, cái kén thịt giam giữ Quỷ Vương bỗng nứt toác trong sương máu đặc quánh!'
      },
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Thủy Tổ Loài Quỷ · Hình Hài Chiến Đấu',
        accent: '#ef4444',
        sfx: 'quake',
        impact: true,
        impactFrames: true,
        kanji: '王',
        shot: { sx: 0.5, sy: 0.36, zoomFrom: 1.44, zoomTo: 1.62, tilt: -1.8 },
        technique: 'Huyết Quỷ Thuật · Hắc Huyết Kinh Cức & Roi Xương Tuyệt Sát',
        text: '«Tamayo... thứ thuốc hóa người rẻ tiền của ngươi đã bị ta phân giải xong rồi. Bây giờ tới lượt toàn bộ Sát Quỷ Đoàn các ngươi phải trả giá!»'
      },
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Thủy Tổ Loài Quỷ',
        accent: '#ef4444',
        sfx: 'slash',
        impact: true,
        kanji: '滅',
        shot: { sx: 0.5, sy: 0.48, zoomFrom: 1.22, zoomTo: 1.04, tilt: 1.5 },
        text: '«Ta là thiên tai bất diệt. Kẻ nào dám cản đường — tất cả sẽ biến thành mồi ăn trong đêm nay!»'
      }
    ]
  },
  {
    id: 'scene-07',
    actId: 'part4',
    actLabel: 'Phần 4 · Cảnh 7',
    title: 'Nakime Bị Hạ — Vô Hạn Thành Trồi Lên Mặt Đất',
    image: 'assets/scenes/scene_07.jpg',
    vfx: 'castle_fall',
    mood: 'battle',
    countdown: '01:22',
    speedlines: true,
    techniqueButtonLabel: 'Pháo Đài Sụp Đổ',
    techniqueBurst: 'castle_fall',
    kanji: '崩',
    beats: [
      {
        speaker: 'Yushiro',
        role: 'Huyết Quỷ Thuật · Thị Giác Liên Kết',
        accent: '#3fb984',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.36, zoomFrom: 1.26, zoomTo: 1.12, tilt: 0 },
        text: '«Bùa chú của ta đã khống chế hoàn toàn thị giác của Nakime rồi! Ta sẽ ép cả Vô Hạn Thành trồi lên mặt đất, để ánh mặt trời thiêu chết ngươi, Muzan!!»'
      },
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Thủy Tổ Loài Quỷ',
        accent: '#ef4444',
        sfx: 'quake',
        impact: true,
        impactFrames: true,
        kanji: '崩',
        shot: { sx: 0.5, sy: 0.48, zoomFrom: 1.05, zoomTo: 1.28, tilt: -2.0 },
        text: '«Vô dụng! Ta thà tự tay bóp nát Nakime còn hơn để ngươi điều khiển pháo đài!» — Trong khoảnh khắc tiếng đàn đứt đoạn, toàn bộ Vô Hạn Thành sụp đổ dữ dội!'
      },
      {
        speaker: 'Kamado Tanjiro',
        role: 'Kiếm Sĩ Sát Quỷ Đoàn',
        accent: '#f3d28e',
        sfx: 'wind',
        shot: { sx: 0.58, sy: 0.72, zoomFrom: 1.38, zoomTo: 1.14, tilt: 1.2 },
        text: '«Chúng ta ra được mặt đất rồi!! Không còn bức tường nào che chắn cho hắn nữa — chỉ cần cầm chân Muzan tới lúc bình minh lên là chúng ta thắng!»'
      }
    ]
  },
  {
    id: 'scene-08',
    actId: 'part4',
    actLabel: 'Phần 4 · Cảnh 8',
    title: 'Trận Tổng Lực Của Các Trụ Cột',
    image: 'assets/scenes/scene_08.jpg',
    vfx: 'hashira_all',
    mood: 'battle',
    countdown: '01:08',
    speedlines: true,
    techniqueButtonLabel: 'Trụ Cột Tổng Tấn Công',
    techniqueBurst: 'hashira_all',
    kanji: '柱',
    beats: [
      {
        speaker: 'Thủy Trụ · Tomioka Giyu',
        role: 'Hơi Thở Của Nước',
        accent: '#38bdf8',
        sfx: 'slash',
        impact: true,
        impactFrames: true,
        kanji: '水',
        shot: { sx: 0.25, sy: 0.58, zoomFrom: 1.38, zoomTo: 1.54, tilt: -1.8 },
        technique: 'Hợp Kích Trụ Cột — Thủy · Xà · Luyến · Phong · Nham',
        text: '«Tất cả Trụ Cột tập trung! Tốc độ roi của Muzan nhanh hơn bất kỳ Thượng Huyền nào — nhưng đừng lùi một bước!»'
      },
      {
        speaker: 'Xà Trụ · Iguro Obanai',
        role: 'Hơi Thở Của Rắn · Hách Đao',
        accent: '#c084fc',
        sfx: 'slash',
        impact: true,
        kanji: '蛇',
        shot: { sx: 0.42, sy: 0.56, zoomFrom: 1.36, zoomTo: 1.52, tilt: 2.0 },
        text: '«Ta sẽ dùng dòng máu ô uế của mình để đánh đổi chiến thắng đêm nay! Nhát kiếm đỏ rực này sẽ khắc sâu vào thân thể ngươi, Muzan!!»'
      },
      {
        speaker: 'Luyến Trụ · Kanroji Mitsuri',
        role: 'Hơi Thở Của Tình Yêu',
        accent: '#f472b6',
        sfx: 'wind',
        impact: true,
        kanji: '柱',
        shot: { sx: 0.52, sy: 0.48, zoomFrom: 1.24, zoomTo: 1.03, tilt: 0 },
        text: '«Mọi người đều đang chiến đấu hết mình — mình cũng không được phép thua! Bảo vệ đồng đội và cầm chân hắn tới sáng!»'
      }
    ]
  },
  {
    id: 'scene-09',
    actId: 'part4',
    actLabel: 'Phần 4 · Cảnh 9',
    title: 'Giấc Mơ Tổ Tiên & Vũ Điệu Của Yoriichi',
    image: 'assets/scenes/scene_09.jpg',
    vfx: 'sun_memory',
    mood: 'memory',
    countdown: '00:56',
    speedlines: false,
    techniqueButtonLabel: 'Vầng Dương Yoriichi',
    techniqueBurst: 'sun_memory',
    kanji: '日',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Ký Ức Huyết Thống Nhà Kamado',
        accent: '#dca850',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.46, zoomFrom: 1.02, zoomTo: 1.14, tilt: 0 },
        text: 'Trúng đòn máu độc của Muzan, Tanjiro gục xuống giữa ranh giới sinh tử. Trong giấc mơ sâu thẳm, cậu hòa làm một với tổ tiên Sumiyoshi và nhìn thấy kiếm sĩ huyền thoại Tsugikuni Yoriichi...'
      },
      {
        speaker: 'Tsugikuni Yoriichi',
        role: 'Kiếm Sĩ Đầu Tiên · Hơi Thở Mặt Trời',
        accent: '#f59e0b',
        sfx: 'fire',
        kanji: '日',
        shot: { sx: 0.5, sy: 0.54, zoomFrom: 1.32, zoomTo: 1.48, tilt: 0 },
        technique: 'Hơi Thở Của Mặt Trời — Mười Hai Thức Hoàn Mỹ',
        text: '«Sumiyoshi à... những kẻ đi sau nhất định sẽ vươn tới cùng một đỉnh cao. Đừng lo lắng, chỉ cần truyền lại vũ điệu này không đứt đoạn...»'
      },
      {
        speaker: 'Kamado Tanjiro',
        role: 'Thức Tỉnh Bí Mật Thức Thứ 13',
        accent: '#ef4444',
        sfx: 'fire',
        impact: true,
        impactFrames: true,
        kanji: '陽',
        shot: { sx: 0.5, sy: 0.48, zoomFrom: 1.24, zoomTo: 1.04, tilt: 0 },
        text: '«Mình hiểu rồi!! Thức Thứ 13 chính là nối liền cả Mười Hai Thức Hơi Thở Mặt Trời thành một vòng tròn bất tận, thiêu đốt mọi trái tim và bộ não của Muzan!!»'
      }
    ]
  },

  /* ===================== HỒI KẾT: ĐẾM NGƯỢC TỚI BÌNH MINH ===================== */
  {
    id: 'scene-10',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 10',
    title: 'Điệu Múa Hỏa Thần: Thức Thứ 13',
    image: 'assets/scenes/scene_10.jpg',
    vfx: 'sun_13th',
    mood: 'climax',
    countdown: '00:44',
    speedlines: true,
    techniqueButtonLabel: 'Thức Thứ 13 · Mặt Trời',
    techniqueBurst: 'sun_13th',
    kanji: '炎',
    beats: [
      {
        speaker: 'Kamado Tanjiro',
        role: 'Hơi Thở Của Mặt Trời · Hách Đao',
        accent: '#f59e0b',
        sfx: 'fire',
        impact: true,
        impactFrames: true,
        kanji: '炎',
        shot: { sx: 0.5, sy: 0.48, zoomFrom: 1.38, zoomTo: 1.12, tilt: -2.0 },
        technique: 'Điệu Múa Hỏa Thần — Thức Thứ 13: Liên Hoàn Nhật Luân',
        text: '«Viên Vũ! Bích La Chi Thiên! Liệt Nhật Hồng Kính! Huyễn Nhật Hồng! Hỏa Xa! Chước Cốt Viêm Dương! Dương Hoa Đột! Phi Luân Dương Viêm! Tà Dương Chuyển Thân! Huy Huy Ân Quang! Nhật Vựng Long Đầu Vũ! Viêm Vũ!!»'
      },
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Ký Ức Kinh Hoàng Ngàn Năm Trỗi Dậy',
        accent: '#ef4444',
        sfx: 'heartbeat',
        impact: true,
        impactFrames: true,
        kanji: '恐',
        shot: { sx: 0.72, sy: 0.44, zoomFrom: 1.34, zoomTo: 1.55, tilt: 2.2 },
        text: '«Đôi bông tai Hanafuda đó... đường kiếm cháy rực đó... Không thể nào! Tại sao bóng dáng của tên quái vật Yoriichi năm xưa lại hiện lên trên thằng nhóc này?!»'
      },
      {
        speaker: 'Kamado Tanjiro',
        role: 'Sát Quỷ Đoàn · Ý Chí Bất Diệt',
        accent: '#f59e0b',
        sfx: 'slash',
        impact: true,
        kanji: '日',
        shot: { sx: 0.46, sy: 0.5, zoomFrom: 1.22, zoomTo: 1.04, tilt: 0 },
        text: '«Ta không phải Yoriichi, nhưng ta mang theo hơi thở của cha ta, của anh Rengoku và tất cả những người đã ngã xuống! Ta sẽ không để ngươi thoát khỏi đêm nay, Muzan!!»'
      }
    ]
  },
  {
    id: 'scene-11',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 11',
    title: 'Bốn Tầng Độc Dược Của Tamayo Phát Tác',
    image: 'assets/scenes/scene_11.jpg',
    vfx: 'tamayo_poison',
    mood: 'battle',
    countdown: '00:28',
    speedlines: true,
    techniqueButtonLabel: 'Liên Kích Tam Kiếm Sĩ',
    techniqueBurst: 'tamayo_poison',
    kanji: '雷',
    beats: [
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Cơ Thể Lão Hóa 9.000 Năm',
        accent: '#c084fc',
        sfx: 'poison',
        impact: true,
        impactFrames: true,
        kanji: '毒',
        shot: { sx: 0.5, sy: 0.42, zoomFrom: 1.38, zoomTo: 1.56, tilt: -1.6 },
        technique: 'Bốn Tầng Độc Dược · Tamayo & Trùng Trụ Shinobu',
        text: '«Không... sao tay ta chậm lại thế này?! Thuốc của Tamayo không chỉ có một tầng — hóa người, lão hóa năm mươi năm mỗi phút, ngăn phân tách, và phá hủy tế bào!!»'
      },
      {
        speaker: 'Zenitsu · Inosuke · Kanao',
        role: 'Đột Kích Bằng Bùa Tàng Hình Yushiro',
        accent: '#facc15',
        sfx: 'thunder',
        impact: true,
        impactFrames: true,
        kanji: '雷',
        shot: { sx: 0.44, sy: 0.54, zoomFrom: 1.3, zoomTo: 1.08, tilt: 2.0 },
        technique: 'Hơi Thở Sấm Sét · Hơi Thở Quái Thú · Hơi Thở Của Hoa',
        text: '«Hỏa Lôi Thần!!» — «Sơn Vương Trảm!!» — «Bỉ Ngạn Chu Nhãn!!» Ba mũi kiếm đồng loạt chém tan làn roi máu, phơi bày những vết sẹo đỏ rực năm xưa Yoriichi từng khắc lên thân Muzan!'
      },
      {
        speaker: 'Xà Trụ · Iguro Obanai',
        role: 'Chiến Đấu Trong Bóng Tối Đôi Mắt',
        accent: '#e2e8f0',
        sfx: 'slash',
        shot: { sx: 0.52, sy: 0.48, zoomFrom: 1.18, zoomTo: 1.04, tilt: 0 },
        text: '«Kể cả mất đi đôi mắt, Kaburamaru vẫn dẫn đường cho kiếm của ta! Tanjiro — hắn đang yếu đi từng giây! Đừng cho hắn cơ hội chạy trốn!!»'
      }
    ]
  },
  {
    id: 'scene-12',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 12',
    title: 'Bình Minh Đang Tới! Giữ Chân Quỷ Vương',
    image: 'assets/scenes/scene_12.jpg',
    vfx: 'dawn_hold',
    mood: 'dawn',
    countdown: '00:05',
    speedlines: true,
    techniqueButtonLabel: 'Ánh Dương Đầu Tiên',
    techniqueBurst: 'dawn_hold',
    kanji: '暁',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Đếm Ngược Tới Bình Minh: 5 Phút Cuối Cùng',
        accent: '#f59e0b',
        sfx: 'heartbeat',
        shot: { sx: 0.5, sy: 0.36, zoomFrom: 1.18, zoomTo: 1.04, tilt: 0 },
        text: 'Đường chân trời phương Đông bắt đầu rạng sáng. Hoảng loạn tột độ trước ánh dương, Muzan hóa thân thành khối thịt em bé khổng lồ nhằm che chắn và đào đất bỏ trốn!'
      },
      {
        speaker: 'Các Kiếm Sĩ Sát Quỷ Đoàn & Đội Kakushi',
        role: 'Liều Mạng Ghìm Chặt Quỷ Vương',
        accent: '#f3d28e',
        sfx: 'quake',
        impact: true,
        kanji: '魂',
        shot: { sx: 0.35, sy: 0.55, zoomFrom: 1.32, zoomTo: 1.46, tilt: -1.5 },
        text: '«Đẩy xe bus tới chặn hắn lại!! Đừng để hắn chui xuống lòng đất!! Dùng cả thân mình mà giữ hắn dưới ánh nắng!!»'
      },
      {
        speaker: 'Tanjiro · Giyu · Sanemi · Gyomei',
        role: 'Hách Đao Xuyên Thấu Đêm Đen',
        accent: '#ef4444',
        sfx: 'fire',
        impact: true,
        impactFrames: true,
        kanji: '暁',
        shot: { sx: 0.6, sy: 0.48, zoomFrom: 1.34, zoomTo: 1.08, tilt: 1.6 },
        text: '«CHỈ CÒN MỘT CHÚT NỮA THÔI!! GHÌM CHẶT LẤY HẮN!! MẶT TRỜI ĐANG LÊN RỒI!!»'
      }
    ]
  },
  {
    id: 'scene-13',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 13',
    title: 'Ánh Mặt Trời Thiêu Rụi Ngàn Năm Ác Mộng',
    image: 'assets/scenes/scene_13.jpg',
    vfx: 'muzan_burn',
    mood: 'dawn',
    countdown: 'BÌNH MINH',
    speedlines: true,
    techniqueButtonLabel: 'Thái Dương Bừng Sáng',
    techniqueBurst: 'muzan_burn',
    kanji: '陽',
    beats: [
      {
        speaker: 'Quỷ Vương · Kibutsuji Muzan',
        role: 'Tiếng Gào Tuyệt Vọng Cuối Cùng',
        accent: '#ef4444',
        sfx: 'sunrise',
        impact: true,
        impactFrames: true,
        kanji: '滅',
        shot: { sx: 0.5, sy: 0.44, zoomFrom: 1.42, zoomTo: 1.58, tilt: -1.5 },
        text: '«KHÔNG!! DỪNG LẠI!! NÓNG QUÁ... ĐỪNG BỎ TA LẠI!! TA KHÔNG MUỐN CHẾT!!»'
      },
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Bình Minh Trên Bầu Trời Đế Đô',
        accent: '#fef08a',
        sfx: 'sunrise',
        impact: true,
        kanji: '陽',
        shot: { sx: 0.5, sy: 0.42, zoomFrom: 1.24, zoomTo: 1.02, tilt: 0 },
        technique: 'Bình Minh Ló Dạng — Kibutsuji Muzan Chính Thức Bị Tiêu Diệt',
        text: 'Vầng thái dương rực rỡ hoàn toàn vượt lên trên rặng núi. Ánh nắng tinh khiết tràn ngập phố phường đổ nát, thiêu rụi hoàn toàn thân xác Kibutsuji Muzan thành những hạt tro vàng tan biến vào hư không!'
      },
      {
        speaker: 'Quạ Kasugai',
        role: 'Khắp Bầu Trời Nhật Bản',
        accent: '#f3d28e',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.35, zoomFrom: 1.08, zoomTo: 1.0, tilt: 0 },
        text: '«QUẠ! QUẠ! CHIẾN THẮNG RỒI!! KIBUTSUJI MUZAN ĐÃ BỊ TIÊU DIỆT!! ĐÊM DÀI NGÀN NĂM ĐÃ CHẤM DỨT!!»'
      }
    ]
  },
  {
    id: 'scene-14',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 14',
    title: 'Quỷ Vương Tanjiro & Nước Mắt Nezuko',
    image: 'assets/scenes/scene_14.jpg',
    vfx: 'tanjiro_light',
    mood: 'tragic',
    countdown: 'BÌNH MINH',
    speedlines: false,
    techniqueButtonLabel: 'Ánh Sáng Ký Ức',
    techniqueBurst: 'tanjiro_light',
    kanji: '絆',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Hiểm Họa Cuối Cùng Của Quỷ Vương',
        accent: '#c92a31',
        sfx: 'heartbeat',
        shot: { sx: 0.5, sy: 0.55, zoomFrom: 1.24, zoomTo: 1.36, tilt: 0 },
        text: 'Trong giây phút hấp hối, Muzan trút toàn bộ máu và chấp niệm vào cơ thể Tanjiro — biến cậu thành Quỷ Vương mới miễn nhiễm ánh mặt trời! Giữa cơn tuyệt vọng, Nezuko vừa trở lại làm người chạy tới ôm chặt anh trai mình.'
      },
      {
        speaker: 'Kamado Nezuko & Tsuyuri Kanao',
        role: 'Liều Thuốc Hóa Người Cuối Cùng Của Shinobu',
        accent: '#f472b6',
        sfx: 'chime',
        impact: true,
        kanji: '絆',
        shot: { sx: 0.52, sy: 0.44, zoomFrom: 1.34, zoomTo: 1.18, tilt: 0 },
        text: '«Anh hai ơi, đừng đi theo bóng tối! Về nhà với em đi anh!!» — Kanao dốc toàn lực đôi mắt cuối cùng lao vào tiêm liều thuốc hóa người vào người Tanjiro!'
      },
      {
        speaker: 'Kamado Tanjiro',
        role: 'Những Bàn Tay Ấm Áp Kéo Về Ánh Sáng',
        accent: '#fde68a',
        sfx: 'sunrise',
        shot: { sx: 0.52, sy: 0.34, zoomFrom: 1.16, zoomTo: 1.02, tilt: 0 },
        text: 'Trong vực sâu tâm thức, Muzan níu kéo cậu ở lại. Nhưng hàng chục bàn tay ấm áp của gia đình, Nezuko và các Trụ Cột đã đỡ lấy lưng cậu, đẩy cậu hướng lên bầu trời xanh: «Tạm biệt nhé, Muzan... Mình phải về nhà rồi!»'
      }
    ]
  },
  {
    id: 'scene-15',
    actId: 'finale',
    actLabel: 'Hồi Kết · Cảnh 15',
    title: 'Ánh Nắng Mới & Khúc Ca Bình Yên',
    image: 'assets/scenes/scene_15.jpg',
    vfx: 'epilogue_sakura',
    mood: 'epilogue',
    countdown: null,
    speedlines: false,
    techniqueButtonLabel: 'Mưa Hoa Anh Đào',
    techniqueBurst: 'epilogue_sakura',
    kanji: '春',
    beats: [
      {
        speaker: 'Người Dẫn Chuyện',
        role: 'Sát Quỷ Đoàn Chính Thức Giải Thể',
        accent: '#f3d28e',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.45, zoomFrom: 1.14, zoomTo: 1.04, tilt: 0 },
        text: 'Không còn loài quỷ nào tồn tại trên thế gian nữa. Cuộc họp Trụ Cột cuối cùng giữa Giyu và Sanemi khép lại lịch sử hàng ngàn năm của Sát Quỷ Đoàn trong lòng biết ơn vô hạn dành cho những người đã ngã xuống.'
      },
      {
        speaker: 'Kamado Tanjiro',
        role: 'Trở Về Ngôi Nhà Trên Núi',
        accent: '#3fb984',
        sfx: 'chime',
        shot: { sx: 0.5, sy: 0.52, zoomFrom: 1.08, zoomTo: 1.16, tilt: 0 },
        text: '«Nezuko, Zenitsu, Inosuke... Mọi người nhìn kìa, hoa anh đào và hoa tử đằng năm nay nở đẹp quá. Cảm ơn vì tất cả chúng ta vẫn còn sống để đón bình minh này.»'
      },
      {
        speaker: 'Hồi Kết · Thanh Gươm Diệt Quỷ',
        role: 'Vô Hạn Thành & Đếm Ngược Tới Bình Minh — Hoàn Tất',
        accent: '#dca850',
        sfx: 'sunrise',
        kanji: '終',
        shot: { sx: 0.5, sy: 0.46, zoomFrom: 1.1, zoomTo: 1.0, tilt: 0 },
        text: 'Ý chí con người là bất diệt. Những nụ cười hôm nay được đánh đổi bằng máu, nước mắt và niềm tin không bao giờ tắt — để thế giới mai sau mãi mãi bình yên dưới ánh mặt trời.'
      }
    ]
  }
];
