export interface WasteModule {
  id: string;
  title: string;
  category: 'wastewater' | 'exhaust' | 'solid';
  theory: string;
  image: string;
  example: string;
}

export const WASTE_DATA: WasteModule[] = [
  {
    id: '1',
    title: 'Xử lý nước thải bằng phương pháp sinh học',
    category: 'wastewater',
    theory: 'Phương pháp sinh học dựa trên hoạt động của vi sinh vật để phân hủy các chất hữu cơ hòa tan và một số chất vô cơ như H2S, sunfua, amoni, nitơ... trong nước thải.',
    image: 'https://picsum.photos/seed/wastewater/800/400',
    example: 'Hệ thống bùn hoạt tính (Activated Sludge Process) tại các nhà máy chế biến thực phẩm.'
  },
  {
    id: '2',
    title: 'Xử lý khí thải bằng phương pháp hấp thụ',
    category: 'exhaust',
    theory: 'Hấp thụ là quá trình hòa tan các chất khí vào trong chất lỏng. Đây là phương pháp hiệu quả để loại bỏ các khí độc hại như SO2, NOx, HCl...',
    image: 'https://picsum.photos/seed/exhaust/800/400',
    example: 'Tháp hấp thụ dùng dung dịch xút (NaOH) để xử lý khí thải lò hơi.'
  },
  {
    id: '3',
    title: 'Quản lý và xử lý chất thải rắn đô thị',
    category: 'solid',
    theory: 'Chất thải rắn đô thị bao gồm rác thải sinh hoạt, thương mại và công nghiệp nhẹ. Các phương pháp xử lý phổ biến gồm chôn lấp hợp vệ sinh, ủ phân compost và thiêu đốt.',
    image: 'https://picsum.photos/seed/solidwaste/800/400',
    example: 'Nhà máy xử lý rác thải Đa Phước với công nghệ chôn lấp hiện đại.'
  },
  {
    id: '4',
    title: 'Phương pháp hóa lý trong xử lý nước thải',
    category: 'wastewater',
    theory: 'Bao gồm các quá trình như keo tụ, tạo bông, lắng, lọc, hấp phụ, trao đổi ion... dùng để loại bỏ các chất lơ lửng, kim loại nặng.',
    image: 'https://picsum.photos/seed/physicochemical/800/400',
    example: 'Sử dụng phèn nhôm để keo tụ nước thải dệt nhuộm.'
  }
];

export const DASHBOARD_STATS = [
  { name: 'Nước thải', value: 45, color: '#8b5cf6' },
  { name: 'Khí thải', value: 30, color: '#d946ef' },
  { name: 'Chất thải rắn', value: 25, color: '#ec4899' },
];

export const MONTHLY_DATA = [
  { month: 'T1', wastewater: 400, exhaust: 240, solid: 240 },
  { month: 'T2', wastewater: 300, exhaust: 139, solid: 221 },
  { month: 'T3', wastewater: 200, exhaust: 980, solid: 229 },
  { month: 'T4', wastewater: 278, exhaust: 390, solid: 200 },
  { month: 'T5', wastewater: 189, exhaust: 480, solid: 218 },
  { month: 'T6', wastewater: 239, exhaust: 380, solid: 250 },
];
