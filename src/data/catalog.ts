import { BranchInfo, Product } from '../types';

export const IMAGES = {
  heroGenerator:
    'https://lh3.googleusercontent.com/aida/ALJJyrBkif7W6kGaInxfgzdX5LljF5EpAWPwyAgEU6CQobp_IzBwJ2aNQ-2h-l8UcvhKTNY2XjeNhqsg7fA8CCSU2HTsxnQCEEa21FW0ZP4QjC0dQdVzfHBGk7TKSKheMLfufceIVasZk5SC35N3EIiRrcfIOjzeBGjdCdJlFB-wDmBxyHYxarZBWBgNf3ofnNBhWUAHP5qjHhHVfxcr3FyUgwFwtubR5knspIJKAyE7RleQHoxbiGCjVxA',
  productD12000iEP:
    'https://lh3.googleusercontent.com/aida/ALJJyrATHLmVIC3yRT8nA0J5Xr7iSAazWHFH7d0S6Z7N2ENzNdmStoCOc7gss8V1ekZiE8_UQkY-L9mG60H1f2P4DHPA4-yAA7uT9yRly9oSksLBBs_fPToByfFqUDneMQo9ekNazarG5SGy9g9R3_WIBe7YNWkE_Ias9XDc_SpKxN9s3xMtEzXQjg13pQt5goPvrMB7Z1t01HwVCV8XhHgpj7Sl4IGxcyC5z9TuFF9z7ZslfbAxCkszA_ftQlg9',
  productD12000iE:
    'https://lh3.googleusercontent.com/aida/ALJJyrCpaQqTz4uu-D8l2qNSdsxiP1Cd4KQEZc6lk-QBcfxdqZG023ld2Setab1B6reLBSb6FXgUuT1gkUTXZKBuWloaODsazLS7yJdWFm7pbssom_npMfid17lYOUh3yd9GpgltW-1eATe-tgQ9yFVFqkxXxY6rbdvnkQSa1sI24o-pwuDulVHNvLzXsX_nypAaBZ8VB7HJSeUif0HJg0AJljW8tQcQyVZhRskX_jElRtYRY4IuYfxvfBOvVII',
  product9kW:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1k3-G-9rCgeG7I8utzLtfevUdfJ8b81HaPQ5H9tG-4y48xyqGjXmYE6inP1ndrEBnxMOYQnRlGgOVcPVA_9HGDQo0wgfHsKWmeA9uSDaCRq9E2iFcLIWCBsa23n4OUUjSSoypo3M39ykrAv2l_5NYywcqZuIxnIG_VtI1AWJ4LqSHBsXbxIGSGyiorW7wTx5pU5YSLByzeLmQCZ-x6NNkhW-ehe-5lOtCfZene7LktNZPqLY',
  fieldApplication:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYTPVyA6R5R78osL-M-3DP3ypcOZlHddj8g7LlIkzw1VW3bQqDaaTntegNQSxYDTZk3JYuGF9CTfkRU26xKCvQyXugB5ASPep-W2pLPXG-9vyRwGkycg1zMXqLRD6Mk2o_RzioecEKqI0X9FYTNVm-rgVUP25rUtHbfzpba1GCBr9m_64Y5nztpxIDVvVEOZiD06Kd9kMm4d5Yi7RVZ6azVotKTwvkj8Q2OWww-OQpstnGbQjlVAj8-1M2',
  galleryControlPanel:
    'https://lh3.googleusercontent.com/aida/ALJJyrAufD-Wn4Sxvn8zj6snqIAZkKGLwepMrfDP9Ow0PitOpFtfHZDr_hbKPsRwNJHHfuJ-CUrpf60jsBPeVqHrOFPOWWiyKhXxWwCWsI8M_lDNwBsDTtz86FXLGF6l4C5t0d0u-knOdOp9dl70bfRnciNdP_HpbyqWa95PoGEVwwn8_HNg1lkLUBUNgxS88bwK2RtsGcoUPsOIw7IPC2eWImUnRqFmCQnEwiaxK_rgURntqjQi5Tak89nAx_G2-gwFVA',
  galleryWheelFrame:
    'https://lh3.googleusercontent.com/aida/ALJJyrAZqsNfuPRUn-ZBTh-yaafzJfVecV6R-vJZMsXhMo-uIVLNaGB04hb8Q12mWnvNBuLSXblcs6dycJ6i9LPtlY_cOGSobIr5QMdr3wTrtn_IL3JYUQiUTZOsmYep7tLaRHq9ABYofvSJFhnw-QLaywikF7wP4ps7XD3_DOb3oUir2_WKcIzBA8-qCNSSKAr7R1b3t6M8rIC4_fzEQhkxD--eWzA0Xh2jT7hzjpXcUlWcQW3vyXp6DdLGNBpw2-g',
  featureCoolingSystem:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqc6SdlGg51tejofhot1FREBglKLYj6PmoyNya3i_nuiUZreJbHWRxlUB8_s10I3ZbqN1sCKM8eNNiGPEHmuzjWkUDBmjGsyui4LW8cjU7MCi9vKAhgwZHVuRgpSvzbWWzU20MjDxE8yPfUHXxWFgTB-DV_u2jm3uoz4on2BonaTfOTgDTR1ChWMbHi_lCpk0lS0llKqDU4IlI-wKnZDT7Lmg1E2bx1ljGjbPtlxH0TlyfL1dCRl_3ObUPyxmTEfM',
  relatedBatteryDb1560:
    'https://lh3.googleusercontent.com/aida/ALJJyrCvW3Vh2ZsvVw38b2j5a93AyU_-FGIAm6ksWBBu-BVc0sw3ykDQIzXaWSO-E3110h3oo0njRM1svoJxNEdXxEa9KglzWrQmp3ultlECAfukY74wwtXCk78eyRKSjStrxiiqn4NpMLz-WIWyAXpVl2XvgBX9_681Y1WXmRtGt1euaFwbl8L4c_6_ScCJS0DxdcBUwvj8RFisOapxqd47_nSuuOSu3SWDj9rkVZNMuc378gg04skLE7WXYuXzYxvCO_k',
  relatedSmartCharger:
    'https://lh3.googleusercontent.com/aida/ALJJyrAriu69gojiXtczLCNFEoBoWwuuPGR0a5RA-1pZVNCnLJynZBf0PRAeLmt826RwBm8R2IUIsNfgjZFu3DXFVFxkqaS_Nx4Gf_Q2QP_CEBAc_FFaPg0uglIHC2aWu7e46mxyhT7DqaUeQrd8Cj8ZW8_-X-IxlDfumqNYfyZryBLkJaTJRnEWRYzx-13gOyrLwwAf5IL0nKFL8rn16uKHKg0sCsWIvai_XYmI8H3RtloM-tAen8BkIlP88pMRrdkB',
};

export const COMPANY_INFO = {
  brandName: 'CỬU LONG AGRI',
  tagline: 'Năng Lượng Nông Nghiệp',
  legalName: 'CÔNG TY TNHH CÔNG NGHỆ NÔNG NGHIỆP CỬU LONG',
  mst: '0316 842 910',
  hotline: '0900 123 456',
  hotlineRaw: '0900123456',
  techHotline: '0900 654 321',
  techHotlineRaw: '0900654321',
  email: 'kinhdoanh@cuulongagri.vn',
  workingHours: '07:30 – 18:00',
  bankName: 'Ngân hàng TMCP Quân Đội (MB Bank)',
  bankShort: 'MB BANK / VIETQR',
  accountHolder: 'CÔNG TY TNHH THIẾT BỊ NÔNG NGHIỆP CỬU LONG',
  accountNumber: '8888 9999 6688',
  accountNumberRaw: '888899996688',
};

export const BRANCHES: BranchInfo[] = [
  {
    id: 'hcm',
    name: 'TP. Hồ Chí Minh (Trụ sở & Kho tổng)',
    shortTitle: 'Kho & Showroom Chính — TP. Hồ Chí Minh / Miền Tây',
    address: 'Số 258 Quốc lộ 1A, P. Tân Tạo, Q. Bình Tân, TP. HCM',
    phone: '0900 123 456',
    phoneRaw: '0900123456',
    icon: 'warehouse',
    pinX: '50%',
    pinY: '36%',
    roadLabel: 'Quốc lộ 1A',
  },
  {
    id: 'can-tho',
    name: 'Cần Thơ (Trạm kỹ thuật ĐBSCL)',
    shortTitle: 'Trạm Kỹ Thuật & Bảo Hành ĐBSCL — Cần Thơ',
    address: '112 Nguyễn Văn Cừ, Q. Ninh Kiều, TP. Cần Thơ',
    phone: '0900 654 321',
    phoneRaw: '0900654321',
    icon: 'build_circle',
    pinX: '34%',
    pinY: '42%',
    roadLabel: 'Nguyễn Văn Cừ',
  },
  {
    id: 'dak-lak',
    name: 'Đắk Lắk (Trạm kỹ thuật Tây Nguyên)',
    shortTitle: 'Trạm Kỹ Thuật Tây Nguyên — Đắk Lắk',
    address: '458 Nguyễn Văn Cừ, P. Tân Lập, TP. Buôn Ma Thuột',
    phone: '0900 888 777',
    phoneRaw: '0900888777',
    icon: 'build_circle',
    pinX: '64%',
    pinY: '32%',
    roadLabel: 'QL14 · Buôn Ma Thuột',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'dji-d12000iep',
    sku: 'DJI-D12000IEP',
    name: 'Máy Phát Điện Máy Bay Nông Nghiệp DJI D12000iEP (12kW)',
    shortName: 'Máy phát điện DJI D12000iEP',
    category: 'generator',
    badge: { text: 'Bán chạy nhất', variant: 'primary' },
    price: 38500000,
    originalPrice: 41000000,
    stockStatus: 'Còn hàng',
    rating: 5,
    reviewCount: 28,
    powerLabel: '12.000W (Sạc DC 9kW)',
    weightLabel: '101 kg',
    compatibilityLabel: 'DJI Agras T40 / T50',
    image: IMAGES.productD12000iEP,
    imageAlt: 'Máy phát điện DJI D12000iEP chuyên dụng sạc pin máy bay nông nghiệp',
    isFeaturedOnHome: true,
    gallery: [
      {
        src: IMAGES.productD12000iEP,
        alt: 'Máy phát điện máy bay nông nghiệp DJI D12000iEP mặt trước',
        label: 'Xem góc chụp mặt trước',
      },
      {
        src: IMAGES.galleryControlPanel,
        alt: 'Bảng điều khiển kỹ thuật số và cổng sạc DC trên DJI D12000iEP',
        label: 'Xem bảng điều khiển',
      },
      {
        src: IMAGES.galleryWheelFrame,
        alt: 'Khung thép chịu lực và bánh xe địa hình ruộng',
        label: 'Xem khung thép và bánh xe',
      },
      {
        src: IMAGES.fieldApplication,
        alt: 'Vận hành sạc pin máy bay phun thuốc DJI Agras ngoài đồng ruộng',
        label: 'Xem ảnh thực tế ngoài ruộng',
      },
    ],
    highlights: [
      'Công suất cực đại 12.000W, sạc đầy pin T40/T50 chỉ 9–12 phút',
      'Khởi động đề nổ 1 chạm thông minh, tiết kiệm nhiên liệu 15%',
      'Bình xăng dung tích lớn 30L, hoạt động liên tục cả ngày',
      'Thiết kế khung thép chịu lực, có bánh xe kéo địa hình ruộng',
    ],
    specs: [
      { label: 'Model', value: 'D12000iEP', isMono: true },
      { label: 'Công suất đầu ra AC', value: '1500W / 220V' },
      { label: 'Công suất sạc DC', value: '9000W', highlight: true },
      { label: 'Dung tích bình nhiên liệu', value: '30L' },
      { label: 'Trọng lượng', value: '101 kg' },
      { label: 'Thời gian sạc', value: '9 - 12 phút' },
      { label: 'Tiêu hao nhiên liệu', value: '~500 ml/kWh' },
    ],
    descriptionTitle: 'Tổng quan máy phát điện biến tần DJI D12000iEP',
    descriptionBody:
      'DJI D12000iEP là trạm phát điện sạc nhanh chuyên dụng cho các dòng máy bay nông nghiệp DJI Agras T40, T50 và các thiết bị điện nông trại 220V. Thiết bị tích hợp trực tiếp bộ chuyển đổi DC công suất cao, loại bỏ nhu cầu mang theo cục sạc rời cồng kềnh.',
    warrantyTitle: 'Chính sách bảo hành & hậu mãi Cửu Long Agri',
    warrantyBody:
      'Bảo hành chính hãng 12 tháng hoặc 1.000 giờ vận hành cho động cơ và bo mạch Inverter. Hỗ trợ đổi mới trong 7 ngày đầu nếu phát sinh lỗi kỹ thuật từ nhà sản xuất và cung cấp dịch vụ bảo dưỡng lưu động tại các tỉnh ĐBSCL, Tây Nguyên và miền Bắc.',
  },
  {
    id: 'dji-d12000ie',
    sku: 'DJI-D12000IE',
    name: 'Máy phát điện DJI D12000iE (12kW)',
    shortName: 'Máy phát điện DJI D12000iE',
    category: 'generator',
    badge: { text: 'Sẵn kho', variant: 'neutral' },
    price: 35900000,
    originalPrice: 37900000,
    stockStatus: 'Còn hàng',
    rating: 5,
    reviewCount: 19,
    powerLabel: '12.000W (AC/DC)',
    weightLabel: '101 kg',
    compatibilityLabel: 'DJI Agras T30 / T40',
    image: IMAGES.productD12000iE,
    imageAlt: 'Máy phát điện DJI D12000iE công suất lớn',
    isFeaturedOnHome: true,
    gallery: [
      {
        src: IMAGES.productD12000iE,
        alt: 'Máy phát điện DJI D12000iE công suất lớn',
        label: 'Xem góc chụp mặt trước',
      },
      {
        src: IMAGES.galleryControlPanel,
        alt: 'Bảng điều khiển kỹ thuật số DJI D12000iE',
        label: 'Xem bảng điều khiển',
      },
      {
        src: IMAGES.galleryWheelFrame,
        alt: 'Khung thép chịu lực và bánh xe địa hình ruộng',
        label: 'Xem khung thép và bánh xe',
      },
      {
        src: IMAGES.fieldApplication,
        alt: 'Vận hành ngoài đồng ruộng',
        label: 'Xem ảnh thực tế ngoài ruộng',
      },
    ],
    highlights: [
      'Công suất ổn định 12.000W hỗ trợ đầu ra kép AC 220V và sạc DC',
      'Hệ thống phun xăng điện tử EFI tiết kiệm nhiên liệu vượt trội',
      'Bình xăng 30L sạc liên tục ~45 lần cho pin máy bay nông nghiệp',
      'Cảm biến cảnh báo thiếu nhớt, tự ngắt khi quá nhiệt hoặc quá tải',
    ],
    specs: [
      { label: 'Model', value: 'D12000iE', isMono: true },
      { label: 'Công suất đầu ra AC', value: '1500W / 220V' },
      { label: 'Công suất sạc DC', value: '9000W', highlight: true },
      { label: 'Dung tích bình nhiên liệu', value: '30L' },
      { label: 'Trọng lượng', value: '101 kg' },
      { label: 'Thời gian sạc', value: '9 - 12 phút' },
      { label: 'Tương thích', value: 'DJI Agras T30 / T40' },
    ],
    descriptionTitle: 'Tổng quan máy phát điện DJI D12000iE',
    descriptionBody:
      'DJI D12000iE là giải pháp trạm sạc đa năng bền bỉ, được nhiều hợp tác xã và đội bay dịch vụ tại Đồng bằng sông Cửu Long tin dùng nhờ khả năng vận hành liên tục dưới thời tiết nắng nóng và chi phí bảo dưỡng tối ưu.',
    warrantyTitle: 'Chính sách bảo hành & hậu mãi Cửu Long Agri',
    warrantyBody:
      'Bảo hành chính hãng 12 tháng hoặc 1.000 giờ hoạt động. Hỗ trợ phụ tùng thay thế sẵn kho tại TP. HCM, Cần Thơ và Đắk Lắk cùng đội ngũ kỹ sư hướng dẫn trực tiếp 24/7.',
  },
  {
    id: 'agri-9000ie',
    sku: 'AGRI-9000IE',
    name: 'Máy phát điện nông nghiệp 9kW',
    shortName: 'Máy phát điện nông nghiệp 9kW',
    category: 'generator',
    badge: { text: 'Gọn nhẹ', variant: 'neutral' },
    price: 24800000,
    originalPrice: 26500000,
    stockStatus: 'Còn hàng',
    rating: 5,
    reviewCount: 15,
    powerLabel: '9.000W (220V / DC)',
    weightLabel: '74 kg',
    compatibilityLabel: 'DJI T20P / T25 & Bơm tưới',
    image: IMAGES.product9kW,
    imageAlt: 'Máy phát điện nông nghiệp 9kW gọn nhẹ cho đội bay và bơm tưới',
    isFeaturedOnHome: true,
    gallery: [
      {
        src: IMAGES.product9kW,
        alt: 'Máy phát điện nông nghiệp 9kW gọn nhẹ',
        label: 'Xem góc chụp mặt trước',
      },
      {
        src: IMAGES.galleryControlPanel,
        alt: 'Bảng điều khiển và đồng hồ điện áp',
        label: 'Xem bảng điều khiển',
      },
      {
        src: IMAGES.galleryWheelFrame,
        alt: 'Bánh xe kéo gọn nhẹ dễ di chuyển bờ ruộng',
        label: 'Xem khung thép và bánh xe',
      },
      {
        src: IMAGES.fieldApplication,
        alt: 'Ứng dụng thực tế tại vườn cây ăn trái và ruộng lúa',
        label: 'Xem ảnh thực tế ngoài ruộng',
      },
    ],
    highlights: [
      'Trọng lượng gọn nhẹ 74 kg, dễ đưa lên xe bán tải hoặc xuồng ghe',
      'Công suất 9.000W phù hợp sạc pin DJI T20P/T25 và chạy bơm tưới 220V',
      'Khởi động đề điện nhẹ nhàng, vận hành êm ái ít tiếng ồn',
      'Chi phí đầu tư hợp lý cho hộ nông dân và đội bay quy mô vừa',
    ],
    specs: [
      { label: 'Model', value: 'AGRI-9000iE', isMono: true },
      { label: 'Công suất đầu ra AC', value: '2200W / 220V' },
      { label: 'Công suất sạc DC', value: '6000W', highlight: true },
      { label: 'Dung tích bình nhiên liệu', value: '22L' },
      { label: 'Trọng lượng', value: '74 kg' },
      { label: 'Thời gian sạc', value: '10 - 14 phút' },
      { label: 'Tiêu hao nhiên liệu', value: '~480 ml/kWh' },
    ],
    descriptionTitle: 'Tổng quan máy phát điện nông nghiệp 9kW',
    descriptionBody:
      'AGRI-9000iE được thiết kế tối ưu độ cơ động cho các vườn cây ăn trái và đồng ruộng có địa hình nhỏ hẹp. Vừa sạc nhanh pin máy bay phun thuốc T20P/T25, vừa cấp nguồn ổn định cho máy bơm và thiết bị điện sinh hoạt nhà vườn.',
    warrantyTitle: 'Chính sách bảo hành & hậu mãi Cửu Long Agri',
    warrantyBody:
      'Bảo hành chính hãng 12 tháng, đổi mới 7 ngày đầu nếu lỗi nhà sản xuất. Giao máy tận vườn và hướng dẫn bảo trì định kỳ miễn phí.',
  },
  {
    id: 'dji-db1560',
    sku: 'DJI-DB1560',
    name: 'Pin thông minh DJI Agras DB1560 (30Ah)',
    shortName: 'Pin thông minh DJI Agras DB1560 (30Ah)',
    category: 'accessory',
    badge: { text: 'Sẵn kho', variant: 'primary' },
    price: 16900000,
    originalPrice: 18200000,
    stockStatus: 'Còn hàng',
    rating: 5,
    reviewCount: 42,
    powerLabel: '30.000 mAh / 52.22V',
    weightLabel: '12.1 kg',
    compatibilityLabel: 'DJI Agras T50 / T40',
    image: IMAGES.relatedBatteryDb1560,
    imageAlt: 'Pin thông minh DJI Agras DB1560',
    gallery: [
      {
        src: IMAGES.relatedBatteryDb1560,
        alt: 'Pin thông minh DJI Agras DB1560',
        label: 'Ảnh sản phẩm chính',
      },
      {
        src: IMAGES.fieldApplication,
        alt: 'Sạc pin DB1560 ngoài đồng ruộng',
        label: 'Ứng dụng thực tế',
      },
      {
        src: IMAGES.galleryControlPanel,
        alt: 'Kết nối sạc nhanh DC với máy phát điện',
        label: 'Cổng kết nối DC',
      },
      {
        src: IMAGES.productD12000iEP,
        alt: 'Tương thích hoàn hảo với DJI D12000iEP',
        label: 'Dùng với D12000iEP',
      },
    ],
    highlights: [
      'Dung lượng cao 30.000 mAh, chu kỳ sạc lên đến 1.500 lần',
      'Vỏ bảo vệ chuẩn kháng nước, kháng bụi IP54 bền bỉ ngoài đồng',
      'Sạc siêu nhanh từ 30% lên 95% chỉ trong 9 phút với DJI D12000iEP',
      'Hệ thống quản lý BMS thông minh chống quá nhiệt và đoản mạch',
    ],
    specs: [
      { label: 'Model', value: 'DB1560', isMono: true },
      { label: 'Dung lượng', value: '30.000 mAh' },
      { label: 'Điện áp danh định', value: '52.22V', highlight: true },
      { label: 'Năng lượng', value: '1.567 Wh' },
      { label: 'Trọng lượng', value: '12.1 kg' },
      { label: 'Chu kỳ sạc bảo hành', value: '1.500 lần' },
      { label: 'Tương thích', value: 'DJI Agras T40 / T50' },
    ],
    descriptionTitle: 'Tổng quan Pin thông minh DJI Agras DB1560',
    descriptionBody:
      'Pin bay thông minh DB1560 tối ưu hiệu suất phun rải cho DJI Agras T40 và T50 với thiết kế tản nhiệt gió trực tiếp, giúp quay vòng sạc – bay liên tục trong giờ cao điểm mùa vụ.',
    warrantyTitle: 'Chính sách bảo hành pin chính hãng',
    warrantyBody:
      'Bảo hành 12 tháng hoặc 1.500 chu kỳ sạc theo tiêu chuẩn DJI Agras Việt Nam. Hỗ trợ kiểm tra dung lượng cell pin miễn phí tại showroom Cần Thơ và TP. HCM.',
  },
  {
    id: 'dji-c10000',
    sku: 'DJI-C10000',
    name: 'Bộ sạc nhanh thông minh C10000',
    shortName: 'Bộ sạc nhanh thông minh C10000',
    category: 'accessory',
    badge: { text: 'Sẵn kho', variant: 'neutral' },
    price: 14500000,
    originalPrice: 15800000,
    stockStatus: 'Còn hàng',
    rating: 5,
    reviewCount: 16,
    powerLabel: '9.000W (Kênh kép)',
    weightLabel: '11.4 kg',
    compatibilityLabel: 'DB1560 / DB800',
    image: IMAGES.relatedSmartCharger,
    imageAlt: 'Bộ sạc nhanh thông minh C10000',
    gallery: [
      {
        src: IMAGES.relatedSmartCharger,
        alt: 'Bộ sạc nhanh thông minh C10000',
        label: 'Ảnh sản phẩm chính',
      },
      {
        src: IMAGES.galleryControlPanel,
        alt: 'Bảng điều khiển và màn hình sạc',
        label: 'Cổng kết nối',
      },
      {
        src: IMAGES.fieldApplication,
        alt: 'Triển khai sạc ngoài hiện trường',
        label: 'Ứng dụng thực tế',
      },
      {
        src: IMAGES.relatedBatteryDb1560,
        alt: 'Tương thích pin DB1560',
        label: 'Pin tương thích',
      },
    ],
    highlights: [
      'Công suất sạc tối đa 9.000W qua nguồn điện lưới 3 pha hoặc máy phát',
      'Cáp sạc chịu nhiệt dài, đầu cắm chống đánh lửa an toàn',
      'Tự động cân bằng điện áp giữa các cell pin khi sạc',
      'Thiết kế tay cầm chắc chắn, dễ mang theo xe đội bay',
    ],
    specs: [
      { label: 'Model', value: 'C10000', isMono: true },
      { label: 'Điện áp đầu vào', value: '220V / 380V' },
      { label: 'Công suất sạc tối đa', value: '9.000W', highlight: true },
      { label: 'Dòng sạc', value: 'Max 175A' },
      { label: 'Trọng lượng', value: '11.4 kg' },
      { label: 'Chiều dài cáp sạc', value: '1.5 m' },
      { label: 'Tương thích', value: 'Pin DB1560 / DB800' },
    ],
    descriptionTitle: 'Tổng quan Bộ sạc nhanh thông minh C10000',
    descriptionBody:
      'C10000 là bộ sạc dự phòng hoặc sạc cố định tại kho trạm bay lý tưởng cho các hợp tác xã cần sạc nhanh nhiều bộ pin DB1560 cùng lúc bằng nguồn điện lưới.',
    warrantyTitle: 'Chính sách bảo hành & hậu mãi',
    warrantyBody:
      'Bảo hành chính hãng 12 tháng, đổi mới 7 ngày đầu nếu lỗi kỹ thuật từ nhà sản xuất.',
  },
];

export const VIETNAM_LOCATIONS: Record<
  string,
  {
    label: string;
    districts: Record<
      string,
      {
        label: string;
        wards: Array<{ value: string; label: string }>;
      }
    >;
  }
> = {
  'dong-thap': {
    label: 'Đồng Tháp',
    districts: {
      'thap-muoi': {
        label: 'Huyện Tháp Mười',
        wards: [
          { value: 'my-an', label: 'Thị trấn Mỹ An' },
          { value: 'phu-dien', label: 'Xã Phú Điền' },
          { value: 'doc-binh-kieu', label: 'Xã Đốc Binh Kiều' },
        ],
      },
      'cao-lanh': {
        label: 'TP. Cao Lãnh',
        wards: [
          { value: 'phuong-1', label: 'Phường 1' },
          { value: 'phuong-2', label: 'Phường 2' },
          { value: 'hoa-an', label: 'Xã Hòa An' },
        ],
      },
      'tam-nong': {
        label: 'Huyện Tam Nông',
        wards: [
          { value: 'tram-chim', label: 'Thị trấn Tràm Chim' },
          { value: 'phu-cuong', label: 'Xã Phú Cường' },
          { value: 'an-long', label: 'Xã An Long' },
        ],
      },
    },
  },
  'an-giang': {
    label: 'An Giang',
    districts: {
      'long-xuyen': {
        label: 'TP. Long Xuyên',
        wards: [
          { value: 'my-xuyen', label: 'Phường Mỹ Xuyên' },
          { value: 'my-binh', label: 'Phường Mỹ Bình' },
          { value: 'my-hoa', label: 'Xã Mỹ Hòa Hưng' },
        ],
      },
      'thoai-son': {
        label: 'Huyện Thoại Sơn',
        wards: [
          { value: 'nui-sap', label: 'Thị trấn Núi Sập' },
          { value: 'oc-eo', label: 'Thị trấn Óc Eo' },
          { value: 'vinh-trach', label: 'Xã Vĩnh Trạch' },
        ],
      },
    },
  },
  'can-tho': {
    label: 'TP. Cần Thơ',
    districts: {
      'ninh-kieu': {
        label: 'Q. Ninh Kiều',
        wards: [
          { value: 'an-hoa', label: 'Phường An Hòa' },
          { value: 'an-khanh', label: 'Phường An Khánh' },
          { value: 'xuan-khanh', label: 'Phường Xuân Khánh' },
        ],
      },
      'co-do': {
        label: 'Huyện Cờ Đỏ',
        wards: [
          { value: 'co-do-tt', label: 'Thị trấn Cờ Đỏ' },
          { value: 'trung-an', label: 'Xã Trung An' },
          { value: 'thanh-phu', label: 'Xã Thạnh Phú' },
        ],
      },
    },
  },
  'long-an': {
    label: 'Long An',
    districts: {
      'tan-an': {
        label: 'TP. Tân An',
        wards: [
          { value: 'phuong-1-la', label: 'Phường 1' },
          { value: 'phuong-4-la', label: 'Phường 4' },
          { value: 'loi-binh-nhon', label: 'Xã Lợi Bình Nhơn' },
        ],
      },
      'moc-hoa': {
        label: 'Huyện Mộc Hóa',
        wards: [
          { value: 'binh-phong-thanh', label: 'Thị trấn Bình Phong Thạnh' },
          { value: 'binh-hoa-dong', label: 'Xã Bình Hòa Đông' },
        ],
      },
    },
  },
  'gia-lai': {
    label: 'Gia Lai',
    districts: {
      'pleiku': {
        label: 'TP. Pleiku',
        wards: [
          { value: 'hoa-lu', label: 'Phường Hoa Lư' },
          { value: 'tra-ba', label: 'Phường Trà Bá' },
          { value: 'bien-ho', label: 'Xã Biển Hồ' },
        ],
      },
      'chu-se': {
        label: 'Huyện Chư Sê',
        wards: [
          { value: 'chu-se-tt', label: 'Thị trấn Chư Sê' },
          { value: 'ia-glai', label: 'Xã Ia Glai' },
        ],
      },
    },
  },
  'dak-lak': {
    label: 'Đắk Lắk',
    districts: {
      'buon-ma-thuot': {
        label: 'TP. Buôn Ma Thuột',
        wards: [
          { value: 'tan-lap', label: 'Phường Tân Lập' },
          { value: 'tan-loi', label: 'Phường Tân Lợi' },
          { value: 'ea-tam', label: 'Phường Ea Tam' },
        ],
      },
      'krong-pak': {
        label: 'Huyện Krông Pắc',
        wards: [
          { value: 'phuoc-an', label: 'Thị trấn Phước An' },
          { value: 'ea-yong', label: 'Xã Ea Yông' },
        ],
      },
    },
  },
};

export const PROMO_CODES: Record<string, { label: string; amount: number }> = {
  CUULONG500: { label: 'Ưu đãi khách hàng mới (-500.000₫)', amount: 500000 },
  DAILY2026: { label: 'Chiết khấu đại lý / HTX (-1.000.000₫)', amount: 1000000 },
};

export function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + '₫';
}

export function getProductById(id: string): Product {
  return PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0];
}
