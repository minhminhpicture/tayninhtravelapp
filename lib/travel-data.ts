import { addDays, lunarToSolar, toISODate } from "@/lib/vietnamese-lunar";

export const SITE_URL = "https://tayninh.lnm.vn";
export const ZALO_URL = "https://zalo.me/0584556556";
export const HOTLINE_DISPLAY = "0584.556.556";
export const HOTLINE_TEL = "tel:0584556556";
export const TICKET_URL = "https://nuibaden.lnm.vn";

export type Tab =
  | "home"
  | "explore"
  | "tour"
  | "events"
  | "food"
  | "rental"
  | "plan"
  | "saved"
  | "guide"
  | "tickets";

export const TAB_ROUTES: Record<Tab, string> = {
  home: "/",
  explore: "/kham-pha",
  guide: "/cam-nang",
  tickets: "/ve-cap-treo",
  tour: "/tour",
  food: "/am-thuc",
  events: "/le-hoi",
  rental: "/thue-xe",
  plan: "/lich-trinh",
  saved: "/da-luu",
};

export function getTabFromPathname(pathname: string): Tab {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "home";
  if (clean === "/kham-pha" || clean.startsWith("/kham-pha/")) return "explore";
  if (clean === "/cam-nang" || clean.startsWith("/cam-nang/")) return "guide";
  if (clean === "/ve-cap-treo") return "tickets";
  if (clean === "/tour") return "tour";
  if (clean === "/am-thuc") return "food";
  if (clean === "/le-hoi") return "events";
  if (clean === "/thue-xe") return "rental";
  if (clean === "/lich-trinh") return "plan";
  if (clean === "/da-luu") return "saved";
  return "home";
}

export type DestinationItem = {
  id: string;
  name: string;
  type: string;
  image: string;
  time: string;
  rating: string;
  address: string;
  mapQuery: string;
  summary: string;
  highlights: string[];
};

export const destinations: DestinationItem[] = [
  {
    id: "nui-ba-den",
    name: "Núi Bà Đen",
    type: "Tâm linh · Thiên nhiên",
    image: "/destinations/mia-nui-ba-den.jpg",
    time: "Cả ngày",
    rating: "4.9",
    address: "Xã Thạnh Tân, Tây Ninh",
    mapQuery: "Núi Bà Đen, Tây Ninh",
    summary:
      "Nóc nhà Nam Bộ cao 986m nổi tiếng với Quần thể Tâm linh Chùa Bà hơn 300 năm tuổi, Sun World Ba Den Mountain, Tượng Phật Bà Tây Bổ Đà Sơn 72m và Đại tượng Phật Di Lặc sa thạch 36m.",
    highlights: [
      "Chinh phục đỉnh 986m chỉ 8 phút qua Tuyến cáp Vân Sơn",
      "Chiêm bái Chùa Bà (Linh Sơn Tiên Thạch Tự) qua Tuyến cáp Chùa Hang",
      "Săn mây sáng sớm (06h00–08h30), thưởng thức Show Nhạc Nước 17h00 & Lễ Dâng Đèn tối Thứ 7",
    ],
  },
  {
    id: "thap-binh-thanh",
    name: "Tháp cổ Bình Thạnh",
    type: "Di tích · Kiến trúc",
    image: "/destinations/thap-binh-thanh-upload.jpeg",
    time: "1 giờ",
    rating: "4.7",
    address: "ĐT786, xã Bình Thạnh, Tây Ninh",
    mapQuery: "Tháp cổ Bình Thạnh, Tây Ninh",
    summary:
      "Di tích kiến trúc văn hóa Óc Eo niên đại hơn 1.000 năm bên hữu ngạn sông Vàm Cỏ Đông, nổi bật với nghệ thuật xếp gạch không mạch vữa độc đáo.",
    highlights: [
      "Di tích lịch sử văn hóa quốc gia với kiến trúc gạch Chăm - Óc Eo cổ",
      "Khuôn viên xanh mát, yên bình lý tưởng để tham quan và chụp ảnh kiến trúc",
      "Kết hợp tham quan trong cung đường Trảng Bàng – Gò Dầu",
    ],
  },
  {
    id: "thap-chop-mat",
    name: "Tháp Chóp Mạt",
    type: "Di tích · Văn hóa Óc Eo",
    image: "/destinations/mia-thap-chop-mat.jpg",
    time: "1 giờ",
    rating: "4.6",
    address: "Ấp Xóm Mới, xã Tân Phong, Tây Ninh",
    mapQuery: "Tháp Chóp Mạt, Tân Biên, Tây Ninh",
    summary:
      "Một trong số ít ngọn tháp cổ thuộc nền văn hóa Óc Eo còn tồn tại gần như nguyên vẹn tại Nam Bộ, mang dấu ấn kiến trúc tôn giáo cổ xưa.",
    highlights: [
      "Kiến trúc gạch nung nguyên khối với hoa văn chạm khắc tinh xảo",
      "Cách trung tâm TP. Tây Ninh khoảng 20km về hướng Tân Biên",
      "Điểm đến yêu thích của du khách tìm hiểu lịch sử & khảo cổ",
    ],
  },
  {
    id: "toa-thanh",
    name: "Tòa Thánh Tây Ninh",
    type: "Văn hóa · Kiến trúc",
    image: "/destinations/mia-toa-thanh.jpg",
    time: "2 giờ",
    rating: "4.8",
    address: "Đường Phạm Hộ Pháp, Hòa Thành, Tây Ninh",
    mapQuery: "Tòa Thánh Tây Ninh",
    summary:
      "Công trình tôn giáo trung tâm của Đạo Cao Đài với kiến trúc rực rỡ kết hợp tinh hoa Đông – Tây, nổi tiếng với nghi thức Đại lễ trang nghiêm vào 12h00 trưa hàng ngày.",
    highlights: [
      "Chiêm ngưỡng hàng cột Long Phụng uy nghi và vòm trời Cửu Trùng Đài",
      "Dự lễ cúng Tứ Thời lúc 12h00 trưa trang trọng với trang phục áo dài trắng",
      "Miễn phí vé tham quan; lưu ý đi cửa hông và giữ yên tĩnh trong chánh điện",
    ],
  },
  {
    id: "chua-go-ken",
    name: "Chùa Gò Kén",
    type: "Tâm linh · Check-in",
    image: "/destinations/chua-go-ken-upload.webp",
    time: "1.5 giờ",
    rating: "4.7",
    address: "QL22B, Long Thành Trung, Tây Ninh",
    mapQuery: "Chùa Gò Kén, Tây Ninh",
    summary:
      "Ngôi cổ tự hơn 100 năm tuổi (Thiền Lâm Tự) mang kiến trúc giao hòa Á – Âu với tượng Bồ Tát Quán Thế Âm cao 25m đứng trên rồng giữa hồ sen.",
    highlights: [
      "Tượng Quán Thế Âm lộ thiên cao 25m uy nghiêm giữa đầm sen",
      "Tượng Phật Thích Ca nhập Niết Bàn dài 25m và Tháp Bảo Tháp Xá Lợi 9 tầng",
      "Không gian thanh tịnh, rất gần Tòa Thánh Tây Ninh (chỉ ~10 phút di chuyển)",
    ],
  },
  {
    id: "ho-dau-tieng",
    name: "Hồ Dầu Tiếng",
    type: "Cắm trại · Hoàng hôn",
    image: "/destinations/mia-ho-dau-tieng.jpg",
    time: "3 giờ",
    rating: "4.8",
    address: "Khu vực hồ Dầu Tiếng, Tây Ninh",
    mapQuery: "Hồ Dầu Tiếng, Tây Ninh",
    summary:
      "Hồ nước nhân tạo lớn bậc nhất Đông Nam Á với mặt nước mênh mông tựa biển hồ, bãi cỏ ven bờ xanh mướt nhìn thẳng về Núi Bà Đen.",
    highlights: [
      "Tọa độ cắm trại glamping, chèo SUP và ngắm hoàng hôn đẹp nhất Tây Ninh",
      "Bãi Đá Trứng & Đảo Nhím thu hút đông bạn trẻ cuối tuần",
      "Thưởng thức các món cá lăng, lẩu măng chua bên bờ hồ gió mát",
    ],
  },
  {
    id: "lo-go",
    name: "Vườn quốc gia Lò Gò – Xa Mát",
    type: "Sinh thái · Khám phá",
    image: "/destinations/mia-lo-go-xa-mat.jpg",
    time: "Nửa ngày",
    rating: "4.8",
    address: "QL22B, xã Tân Bình, Tân Biên, Tây Ninh",
    mapQuery: "Vườn quốc gia Lò Gò Xa Mát, Tây Ninh",
    summary:
      "Khu bảo tồn sinh thái rừng chuyển tiếp với hệ động thực vật quý hiếm như sếu đầu đỏ, vượn má vàng và tuyến du thuyền trên thượng nguồn sông Vàm Cỏ Đông.",
    highlights: [
      "Đạp xe xuyên rừng dầu cổ thụ & ngắm trảng cỏ ngập nước theo mùa",
      "Đi thuyền dọc sông Vàm Cỏ Đông qua cột mốc biên giới",
      "Trải nghiệm du lịch sinh thái kết hợp về nguồn Căn cứ Trung ương Cục Miền Nam",
    ],
  },
  {
    id: "ma-thien-lanh",
    name: "Ma Thiên Lãnh",
    type: "Thiên nhiên · Trekking",
    image: "/destinations/mia-ma-thien-lanh.jpg",
    time: "Nửa ngày",
    rating: "4.7",
    address: "Xã Bình Minh, Tây Ninh",
    mapQuery: "Ma Thiên Lãnh, Tây Ninh",
    summary:
      "Thung lũng xanh thẳm nằm giữa ba ngọn núi Bà Đen – Heo – Phụng, nổi tiếng với Hồ Đá Ma Thiên Lãnh trong vắt, suối Vàng và cung đường trekking hoang sơ.",
    highlights: [
      "Ngắm mặt hồ xanh ngọc bích nằm lọt thỏm giữa vách đá hùng vĩ",
      "Khí hậu mát mẻ, nhiều vườn xoài và suối đá tự nhiên",
      "Điểm xuất phát cho các cung trekking chinh phục Núi Bà Đen từ phía sau",
    ],
  },
];

export type ServiceId = "guide" | "tour" | "ticket" | "rental";

export const services: Array<{
  id: ServiceId;
  title: string;
  note: string;
  image: string;
  color: string;
  href: string;
}> = [
  { id: "guide", title: "Cẩm nang du lịch", note: "Bí kíp Sun World & Tra cứu du khách", image: "/destinations/mia-nui-ba-den.jpg", color: "purple", href: "/cam-nang" },
  { id: "tour", title: "Tour Tây Ninh", note: "1 ngày · 2 ngày 1 đêm", image: "/tour.webp", color: "mint", href: "/tour" },
  { id: "ticket", title: "Vé cáp treo", note: "Ưu đãi Combo Chùa & Đỉnh 200.000đ (19/12–31/12)", image: "/uu-dai-cap-treo-cuoi-nam-2026.jpg", color: "amber", href: "/" },
  { id: "rental", title: "Thuê xe", note: "Kiểm tra lịch xe máy · VinFast VF3", image: "/vehicle.png", color: "blue", href: "/thue-xe" },
];

export const heroSlides = [
  { image: "/destinations/trang-ta-not-upload.png", alt: "Toàn cảnh thiên nhiên Trảng Tà Nốt, Tây Ninh" },
  { image: "/destinations/chua-go-ken-upload.webp", alt: "Toàn cảnh Chùa Gò Kén nhìn từ trên cao" },
  { image: "/destinations/thap-binh-thanh-upload.jpeg", alt: "Tháp cổ Bình Thạnh giữa khuôn viên xanh" },
];

export const socialChannels = [
  {
    label: "Zalo Hỗ trợ Du lịch Tây Ninh",
    note: "Hotline & Tư vấn đặt vé 24/7: 0584.556.556",
    url: ZALO_URL,
    tone: "zalo",
  },
  {
    label: "TikTok Tây Ninh Trips",
    note: "Video ngắn và trải nghiệm thực tế",
    url: "https://www.tiktok.com/@tayninhtrips",
    tone: "tiktok",
  },
  {
    label: "Facebook Tây Ninh Trip",
    note: "Tin mới và gợi ý hành trình",
    url: "https://www.facebook.com/tayninhtrip",
    tone: "facebook",
  },
  {
    label: "Cộng đồng Tây Ninh",
    note: "Chia sẻ kinh nghiệm cùng thành viên",
    url: "https://www.facebook.com/groups/253074593088919",
    tone: "group",
  },
];

export const tourDays = [
  {
    day: "Ngày 1",
    title: "Nội thành Tây Ninh",
    image: "/destinations/toa-thanh.webp",
    stops: [
      { time: "07:30", name: "Đến Tây Ninh, nhận phòng & ăn sáng" },
      { time: "08:00", name: "Đình Hiệp Ninh" },
      { time: "09:30", name: "Chùa Giác Ngạn" },
      { time: "12:00", name: "Tòa Thánh Tây Ninh" },
      { time: "15:00", name: "Chùa Gò Kén" },
      { time: "18:00", name: "Ăn tối & nghỉ đêm" },
    ],
  },
  {
    day: "Ngày 2",
    title: "Núi Bà Đen & Hồ Dầu Tiếng",
    image: "/destinations/nui-ba-den.jpg",
    stops: [
      { time: "06:00", name: "Trả phòng, ăn sáng gần chân núi" },
      { time: "07:30", name: "Quần thể tâm linh Núi Bà Đen" },
      { time: "10:30", name: "Đỉnh Núi Bà Đen & các công trình biểu tượng" },
      { time: "12:00", name: "Ăn trưa, di chuyển xuống núi" },
      { time: "13:30", name: "Chùa Khedol" },
      { time: "14:30", name: "Chùa Thái Sơn – núi Cậu" },
      { time: "17:00", name: "Dùng bữa bên Hồ Dầu Tiếng" },
    ],
  },
];

export type EventItem = {
  name: string;
  lunarDate: string;
  startDate: string;
  endDate: string;
  location: string;
  image: string;
  note: string;
  mapQuery: string;
  url?: string;
};

type AnnualEvent = Omit<EventItem, "startDate" | "endDate"> & {
  lunarStart: { day: number; month: number };
  lunarEnd?: { day: number; month: number };
  throughLunarMonthEnd?: boolean;
};

export const annualEvents: AnnualEvent[] = [
  {
    name: "Lễ vía Đức Phật Di Lặc",
    lunarDate: "Mùng 1 tháng Giêng",
    lunarStart: { day: 1, month: 1 },
    location: "Núi Bà Đen",
    image: "/events/xuan-nui-ba-den.jpg",
    note: "Nghi lễ cầu an đầu năm, dâng hương và chiêm bái tượng Phật lớn trên đỉnh núi.",
    mapQuery: "Khu du lịch Núi Bà Đen, Tây Ninh",
  },
  {
    name: "Hội Xuân Núi Bà Đen",
    lunarDate: "Mùng 4 – hết tháng Giêng",
    lunarStart: { day: 4, month: 1 },
    throughLunarMonthEnd: true,
    location: "Khu du lịch Núi Bà Đen",
    image: "/events/xuan-nui-ba-den.jpg",
    note: "Sự kiện lớn nhất đầu năm với nghi thức Phật giáo, dâng hương, cầu bình an, văn hóa dân gian và biểu diễn nghệ thuật.",
    mapQuery: "Khu du lịch Núi Bà Đen, Tây Ninh",
  },
  {
    name: "Đại lễ vía Đức Chí Tôn",
    lunarDate: "Mùng 9 tháng Giêng",
    lunarStart: { day: 9, month: 1 },
    lunarEnd: { day: 10, month: 1 },
    location: "Tòa Thánh Tây Ninh",
    image: "/events/yen-dieu-tri-cung.jpg",
    note: "Đại lễ quan trọng nhất của đạo Cao Đài, tín đồ khắp nơi quy tụ về Tòa Thánh với nghi thức trang trọng.",
    mapQuery: "Tòa Thánh Tây Ninh",
  },
  {
    name: "Lễ hội truyền thống Động Kim Quang",
    lunarDate: "14 tháng Giêng",
    lunarStart: { day: 14, month: 1 },
    location: "Động Kim Quang, Núi Bà Đen",
    image: "/events/dong-kim-quang.jpg",
    note: "Lễ rước kiệu, dâng hương và biểu diễn văn nghệ dân gian gắn với lịch sử, tín ngưỡng địa phương.",
    mapQuery: "Động Kim Quang, Tây Ninh",
  },
  {
    name: "Lễ vía Quán Thế Âm Bồ Tát",
    lunarDate: "19 tháng 2 âm lịch",
    lunarStart: { day: 19, month: 2 },
    location: "Núi Bà Đen",
    image: "/events/xuan-nui-ba-den.jpg",
    note: "Đại lễ tôn kính Quán Thế Âm Bồ Tát với hàng ngàn phật tử dâng hương, tụng kinh và phóng sinh.",
    mapQuery: "Khu du lịch Núi Bà Đen, Tây Ninh",
  },
  {
    name: "Đại lễ Phật Đản",
    lunarDate: "Rằm tháng 4 âm lịch",
    lunarStart: { day: 15, month: 4 },
    location: "Các chùa & Tòa Thánh Tây Ninh",
    image: "/events/dong-kim-quang.jpg",
    note: "Kỷ niệm ngày Đức Phật Thích Ca đản sinh, các chùa tổ chức lễ tắm Phật, thả đèn hoa đăng trang trọng.",
    mapQuery: "Núi Bà Đen, Tây Ninh",
  },
  {
    name: "Lễ vía Bà Linh Sơn Thánh Mẫu",
    lunarDate: "Mùng 4–6 tháng 5 âm lịch",
    lunarStart: { day: 4, month: 5 },
    lunarEnd: { day: 6, month: 5 },
    location: "Núi Bà Đen",
    image: "/events/via-ba-linh-son.jpg",
    note: "Lễ hội tâm linh lớn nhất miền Nam với nghi thức Trình thập cúng, thu hút hàng triệu khách hành hương.",
    mapQuery: "Linh Sơn Tiên Thạch Tự, Tây Ninh",
  },
  {
    name: "Lễ Vu Lan – Báo hiếu",
    lunarDate: "Rằm tháng 7 âm lịch",
    lunarStart: { day: 15, month: 7 },
    location: "Các chùa Tây Ninh",
    image: "/events/vu-lan-hoa-dang.jpg",
    note: "Mùa Vu Lan báo hiếu, các chùa tổ chức lễ cầu siêu, bông hồng cài áo và thả đèn hoa đăng trên sông.",
    mapQuery: "Núi Bà Đen, Tây Ninh",
  },
  {
    name: "Đại lễ Hội yến Diêu Trì Cung",
    lunarDate: "Rằm tháng 8 âm lịch",
    lunarStart: { day: 15, month: 8 },
    location: "Tòa Thánh Tây Ninh",
    image: "/events/yen-dieu-tri-cung.jpg",
    note: "Đại lễ quan trọng của đạo Cao Đài với nghi thức trang trọng, múa rồng, múa lân và diễn hành xe hoa.",
    mapQuery: "Tòa Thánh Tây Ninh",
  },
  {
    name: "Lễ kỷ niệm Đức Quyền Giáo Tông",
    lunarDate: "12 tháng 10 âm lịch",
    lunarStart: { day: 12, month: 10 },
    location: "Tòa Thánh Tây Ninh",
    image: "/events/yen-dieu-tri-cung.jpg",
    note: "Lễ tưởng niệm Đức Quyền Giáo Tông, tín đồ Cao Đài khắp nơi hội tụ dâng hương và tế lễ long trọng.",
    mapQuery: "Tòa Thánh Tây Ninh",
  },
  {
    name: "Lễ giỗ Quan Lớn Trà Vong",
    lunarDate: "15 tháng 10 âm lịch",
    lunarStart: { day: 15, month: 10 },
    location: "Đền Trà Vong, Trảng Bàng",
    image: "/events/quan-lon-tra-vong.jpg",
    note: "Dịp tưởng nhớ vị tướng có công bảo vệ vùng đất, kết hợp hát bội, diễn tuồng và hội chợ ẩm thực.",
    mapQuery: "Đền thờ Quan Lớn Trà Vong, Tây Ninh",
  },
];

export function resolveAnnualEvents(lunarYear: number): EventItem[] {
  return annualEvents.map(({ lunarStart, lunarEnd, throughLunarMonthEnd, ...event }) => {
    const startDate = toISODate(lunarToSolar(lunarStart.day, lunarStart.month, lunarYear));
    let endDate = startDate;
    if (lunarEnd) endDate = toISODate(lunarToSolar(lunarEnd.day, lunarEnd.month, lunarYear));
    if (throughLunarMonthEnd) {
      const nextMonthStart = toISODate(lunarToSolar(1, lunarStart.month + 1, lunarYear));
      endDate = addDays(nextMonthStart, -1);
    }
    return { ...event, startDate, endDate };
  });
}

export function eventsAroundToday(today: string): EventItem[] {
  const year = Number(today.slice(0, 4));
  return [...resolveAnnualEvents(year), ...resolveAnnualEvents(year + 1)];
}

export function getEventStatus(event: EventItem, today: string): "happening" | "upcoming" | "past" {
  if (today >= event.startDate && today <= event.endDate) return "happening";
  if (today < event.startDate) return "upcoming";
  return "past";
}

export function getMonthLabel(monthIndex: number): string {
  const labels = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
  return labels[monthIndex] || "";
}

export function formatDateRange(startDate: string, endDate: string): string {
  const fmt = (d: string) => { const p = d.split("-"); return `${p[2]}/${p[1]}/${p[0]}`; };
  if (startDate === endDate) return fmt(startDate);
  return `${fmt(startDate)} – ${fmt(endDate)}`;
}

export const foodCategories = [
  { id: "all", label: "Tất cả" },
  { id: "savory", label: "Món mặn" },
  { id: "ricepaper", label: "Bánh tráng" },
  { id: "gift", label: "Đặc sản quà" },
  { id: "vegetarian", label: "Món chay" },
  { id: "sweet", label: "Món ngọt" },
];

export const foods = [
  { name: "Mãng Cầu Bà Đen", category: "gift", image: "/foods/mang-cau.jpg", note: "Đặc sản nổi bật của vùng chân Núi Bà Đen, thơm và có vị ngọt thanh.", url: "https://zalo.me/2227000692046430780" },
  { name: "Bánh canh Trảng Bàng", category: "savory", image: "/foods/banh-canh-trang-bang.jpg", note: "Sợi bánh canh mềm dai, nước dùng xương ngọt thanh, thường dùng kèm thịt heo và rau." },
  { name: "Bò tơ Tây Ninh", category: "savory", image: "/foods/bo-to.jpg", note: "Thịt mềm, ngọt vừa; phổ biến với các món nướng, lẩu, nhúng giấm." },
  { name: "Ốc núi Bà Đen", category: "savory", image: "/foods/oc-nui.jpg", note: "Ốc sống trong hang đá, có vị thảo mộc; thường hấp, luộc hoặc xào." },
  { name: "Mắm chua thịt luộc", category: "savory", image: "/foods/mam-chua-thit-luoc.jpg", note: "Vị chua, cay, mặn, ngọt; ăn cùng thịt luộc, bánh tráng và rau sống." },
  { name: "Bánh xèo rau rừng", category: "savory", image: "/foods/banh-xeo-rau-rung.jpg", note: "Bánh xèo giòn cuốn cùng nhiều loại rau rừng đặc trưng Tây Ninh." },
  { name: "Bánh tráng phơi sương", category: "ricepaper", image: "/foods/banh-trang-phoi-suong.jpg", note: "Bánh dẻo dai, có thể dùng trực tiếp; đặc sản nổi tiếng của Trảng Bàng." },
  { name: "Bánh tráng cuốn", category: "ricepaper", image: "/foods/banh-trang-cuon.jpg", note: "Nhiều vị mặn, ngọt, cay, chua; thường cuốn cùng tép hành, bơ hoặc muối." },
  { name: "Bánh tráng nướng", category: "ricepaper", image: "/foods/banh-trang-nuong.jpg", note: "Món ăn vặt giòn thơm, dễ mua khi khám phá Tây Ninh." },
  { name: "Muối Tây Ninh", category: "gift", image: "/foods/muoi-tay-ninh.jpg", note: "Có cả loại chay và mặn; phù hợp dùng tại chỗ hoặc mua về làm quà." },
  { name: "Nem bưởi", category: "vegetarian", image: "/foods/nem-buoi.jpg", note: "Món chay đặc trưng, có vị chua ngọt và kết cấu dai nhẹ." },
  { name: "Bánh canh chay", category: "vegetarian", image: "/foods/banh-canh-chay.jpg", note: "Lựa chọn thanh nhẹ, phù hợp hành trình tham quan vùng đất Thánh." },
  { name: "Kẹo thèo lèo", category: "sweet", image: "/foods/keo-theo-leo.jpg", note: "Món ngọt giòn thơm từ đậu phộng và mạch nha, tiện mua làm quà." },
  { name: "Mứt chùm ruột", category: "sweet", image: "/foods/mut-chum-ruot.jpg", note: "Vị chua ngọt, màu đỏ bắt mắt, là món quà vặt quen thuộc." },
];

export type GuideCategory = "all" | "cable" | "attraction" | "transport" | "food" | "tips" | "itinerary";

export interface GuideArticle {
  id: string;
  category: GuideCategory;
  title: string;
  badge: string;
  image: string;
  images?: { url: string; caption: string }[];
  summary: string;
  highlights: string[];
  content: string[];
  tips?: string;
  mapQuery?: string;
  actionText?: string;
  actionType?: "map" | "ticket" | "zalo" | "tour" | "rental";
}

export interface GuideFaq {
  id: string;
  question: string;
  answer: string;
  category: GuideCategory;
}

export const guideCategories: { id: GuideCategory; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "cable", label: "Cáp treo & Vé" },
  { id: "attraction", label: "Điểm đến" },
  { id: "transport", label: "Di chuyển" },
  { id: "food", label: "Ẩm thực" },
  { id: "tips", label: "Mẹo & Lưu ý" },
  { id: "itinerary", label: "Lịch trình" },
];

export const guideArticles: GuideArticle[] = [
  {
    id: "tuyen-cap-van-son",
    category: "cable",
    title: "Tuyến cáp Vân Sơn – Hành trình chinh phục Nóc nhà Nam Bộ 986m",
    badge: "Sun World Ba Den",
    image: "/guide/tuong-phat-ba-chieu-toi.webp",
    images: [
      { url: "/guide/tuong-phat-ba-chieu-toi.webp", caption: "Tượng Phật Bà Tây Bổ Đà Sơn 72m lung linh ánh vàng hoàng hôn" },
      { url: "/guide/quang-truong-dinh-nui.webp", caption: "Quảng trường đỉnh núi & Vườn hoa Sun World" },
      { url: "/guide/nui-ba-den-toan-canh-that.webp", caption: "Toàn cảnh Núi Bà Đen từ trên cao" },
    ],
    summary: "Tuyến cáp treo đưa du khách từ chân núi lên thẳng đỉnh Núi Bà Đen, chiêm bái Tượng Phật Bà Tây Bổ Đà Sơn và Tượng Bồ Tát Di Lặc sa thạch.",
    highlights: [
      "Chiêm bái Tượng Phật Bà Bằng Đồng cao nhất Châu Á (72m)",
      "Đại tượng Phật Bồ Tát Di Lặc sa thạch lớn bậc nhất thế giới (36m)",
      "Trung tâm triển lãm Phật giáo công nghệ 3D Mapping & Hologram",
      "Bách hoa quán & Cảnh quan mây ngàn đỉnh núi",
    ],
    content: [
      "Tuyến cáp Vân Sơn sở hữu chiều dài 1.847m, rút ngắn thời gian di chuyển lên đỉnh Núi Bà Đen chỉ còn khoảng 8 phút.",
      "Ưu đãi đặc biệt cuối năm (19/12 – 31/12/2026): Combo Cáp treo Lên Chùa & Đỉnh Núi chỉ 200.000đ. Bảng giá niêm yết từ 30/11/2026: Tuyến Đỉnh Vân Sơn 450.000đ (Người lớn), 350.000đ (Trẻ em 1m-1m4); Vé sau 17h còn 300.000đ / 200.000đ. Trẻ em dưới 1m miễn phí.",
      "Du khách có thể chọn Combo Cáp Đỉnh + Chùa hoặc Combo Cáp Vân Sơn + Buffet (650.000đ ngày thường · 700.000đ cuối tuần) để tiết kiệm chi phí nhất.",
    ],
    tips: "💡 Mẹo: Du khách nên đặt vé trước trực tuyến qua Zalo 0584.556.556 hoặc cổng QR để nhận mã vào thẳng cổng cáp treo mà không cần xếp hàng.",
    mapQuery: "Đỉnh Núi Bà Đen, Tây Ninh",
    actionText: "Đặt vé cáp treo online",
    actionType: "ticket",
  },
  {
    id: "tuyen-cap-chua-hang",
    category: "cable",
    title: "Tuyến cáp Chùa Hang – Hành hương Quần thể Chùa Bà hơn 300 năm",
    badge: "Tâm linh linh thiêng",
    image: "/guide/phat-tu-dang-huong-chua-ba.webp",
    images: [
      { url: "/guide/phat-tu-dang-huong-chua-ba.webp", caption: "Phật tử dâng hương chiêm bái Chùa Bà" },
      { url: "/guide/chua-ba-chieu-toi.webp", caption: "Linh Sơn Tiên Thạch Tự lung linh chiều tối" },
    ],
    summary: "Tuyến cáp đưa du khách lên khu vực Chùa Bà (Linh Sơn Tiên Thạch Tự), trung tâm hành hương tâm linh lớn bậc nhất miền Nam.",
    highlights: [
      "Chiêm bái Linh Sơn Tiên Thạch Tự (Chùa Bà) hơn 300 năm",
      "Khám phá Hang Cậu, Hang Gió, Chùa Hang linh thiêng",
      "Ngắm toàn cảnh thung lũng núi Bà Đen từ lưng chừng núi",
    ],
    content: [
      "Tuyến cáp Chùa Hang có chiều dài 1.246m, đưa du khách cập bến Ga Chùa Hang trang nghiêm chỉ sau 5 phút.",
      "Ưu đãi đặc biệt cuối năm (19/12 – 31/12/2026): Combo Cáp treo Lên Chùa & Đỉnh Núi chỉ 200.000đ. Bảng giá niêm yết từ 30/11/2026: Tuyến Chùa Hang 2 chiều 250.000đ (Người lớn), 150.000đ (Trẻ em); Vé 1 chiều 150.000đ / 100.000đ; Vé sau 17h 2 chiều 150.000đ / 100.000đ.",
      "Du khách có thể lựa chọn Tuyến cáp Tâm An (450.000đ / 350.000đ) hoặc Combo Cáp Đỉnh + Chùa để khám phá trọn vẹn hai phân khu.",
    ],
    tips: "💡 Lưu ý: Khi đến chiêm bái Chùa Bà, du khách lưu ý ăn mặc lịch sự, trang nghiêm, kín đáo.",
    mapQuery: "Linh Sơn Tiên Thạch Tự, Tây Ninh",
    actionText: "Chỉ đường Chùa Bà",
    actionType: "map",
  },
  {
    id: "huong-dan-di-chuyen",
    category: "transport",
    title: "Cách di chuyển từ TP.HCM & các tỉnh đến Tây Ninh tiện lợi nhất",
    badge: "Cẩm nang di chuyển",
    image: "/destinations/trang-ta-not-upload.png",
    images: [
      { url: "/destinations/trang-ta-not-upload.png", caption: "Cung đường xanh rợp bóng mát du lịch Tây Ninh" },
      { url: "/guide/nui-ba-den-toan-canh-that.webp", caption: "Hướng nhìn toàn cảnh Núi Bà Đen từ xa" },
    ],
    summary: "Tổng hợp các phương tiện di chuyển nhanh chóng: Xe khách, Limousine, xe máy và ô tô cá nhân đến Tây Ninh.",
    highlights: [
      "Xe khách/Limousine: Chạy thẳng từ TP.HCM đến chân núi Bà Đen (1.5 - 2 tiếng)",
      "Xe cá nhân (Ô tô/Xe máy): Di chuyển lộ trình QL22 -> Cầu vượt Gò Dầu -> Đ. Bời Lời",
      "Di chuyển tại Tây Ninh: Thuê xe máy dạo phố hoặc VinFast VF3 có điều hòa mát mẻ",
    ],
    content: [
      "Khoảng cách từ trung tâm TP.HCM đến Núi Bà Đen khoảng 95km. Xe khách và limousine đưa đón tận nơi chạy liên tục các chuyến từ 4h00 sáng.",
      "Nếu đi bằng xe máy hoặc ô tô cá nhân, du khách chạy theo Quốc lộ 22 đến ngã ba Trảng Bàng, rẽ về hướng TP. Tây Ninh và theo đường Bời Lời đi thẳng đến khu du lịch Sun World.",
      "Để chủ động tham quan các điểm phụ như Tòa Thánh, Hồ Dầu Tiếng, Tháp Bình Thạnh, du khách có thể đặt thuê xe máy hoặc xe VinFast VF3 ngay trên ứng dụng.",
    ],
    tips: "💡 Gợi ý: Nếu đi cùng gia đình hoặc nhóm bạn, thuê xe VinFast VF3 là lựa chọn lý tưởng vừa mát mẻ vừa dễ di chuyển trong nội thành.",
    actionText: "Kiểm tra lịch thuê xe",
    actionType: "rental",
  },
  {
    id: "checkin-dinh-nui",
    category: "attraction",
    title: "Top 5 điểm check-in không thể bỏ lỡ tại Sun World Ba Den Mountain",
    badge: "Check-in & Trải nghiệm",
    image: "/guide/quang-truong-dinh-nui.webp",
    images: [
      { url: "/guide/quang-truong-dinh-nui.webp", caption: "Quảng trường & Vườn hoa Sun World trên đỉnh núi" },
      { url: "/guide/tuong-phat-ba-chieu-toi.webp", caption: "Chiêm bái Tượng Phật Bà 72m lúc chiều tà" },
      { url: "/guide/nhac-nuoc-di-lac-that.jpg", caption: "Show Nhạc Nước bên Tượng Di Lặc sa thạch" },
    ],
    summary: "Khám phá các công trình biểu tượng tâm linh và kiến trúc đỉnh cao trên nóc nhà Nam Bộ.",
    highlights: [
      "Tượng Phật Bà Tây Bổ Đà Sơn đúc bằng 170 tấn đồng đỏ",
      "Tượng Bồ Tát Di Lặc sa thạch với nụ cười hoan hỉ trên đại đĩa bối",
      "Màn chiếu phim Phật giáo 3D Mapping tại tâm đỉnh núi",
      "Cột mốc tọa độ 986m & Trảng hoa ngàn sắc nở quanh năm",
      "Lễ dâng đèn hoa đăng lung linh vào tối Thứ 7 hàng tuần",
    ],
    content: [
      "Đỉnh Núi Bà Đen không chỉ là di tích tâm linh linh thiêng mà còn là thiên đường thưởng ngoạn cảnh sắc thiên nhiên.",
      "Tại trung tâm triển lãm Phật giáo dưới chân tượng Phật Bà, du khách được khám phá những bí ẩn vũ trụ và di sản Phật giáo thế giới qua công nghệ Hologram và 3D Mapping hiện đại.",
      "Vào lúc chiều muộn và buổi tối, đỉnh núi khoác lên mình không gian lung linh huyền ảo với hàng ngàn ngọn đèn hoa đăng tỏa sáng.",
    ],
    tips: "💡 Thời gian: Nên có mặt trên đỉnh núi trước 17h00 để ngắm trọn vẹn khoảnh khắc hoàng hôn tuyệt đẹp và tham gia lễ dâng đèn hoa đăng.",
    mapQuery: "Núi Bà Đen, Tây Ninh",
    actionText: "Xem trên Google Maps",
    actionType: "map",
  },
  {
    id: "am-thuc-buffet-van-son",
    category: "food",
    title: "Thưởng thức ẩm thực Buffet Vân Sơn & Đặc sản Tây Ninh đỉnh núi",
    badge: "Ẩm thực phong phú",
    image: "/guide/buffet-van-son-dinh-nui.jpg",
    images: [
      { url: "/guide/buffet-van-son-dinh-nui.jpg", caption: "Nhà hàng Buffet Vân Sơn trên đỉnh Núi Bà Đen" },
      { url: "/foods/banh-canh-trang-bang.jpg", caption: "Bánh canh Trảng Bàng đặc sản Tây Ninh" },
      { url: "/foods/bo-to.jpg", caption: "Bò tơ Tây Ninh nướng thơm lừng" },
    ],
    summary: "Trải nghiệm nhà hàng Buffet Vân Sơn với hơn 80 món ăn mặn/chay đặc sắc cùng ẩm thực Tây Ninh truyền thống.",
    highlights: [
      "Hơn 80 món ăn đa dạng từ ẩm thực Á - Âu đến đặc sản 3 miền",
      "Khu ẩm thực Chay phong phú chuẩn phong vị hành hương",
      "Không gian nhà hàng sang trọng kính tràn viễn cảnh ngắm mây núi",
      "Đặc sản mang về: Mãng cầu Bà Đen, Muối ớt Tây Ninh, Bánh tráng phơi sương",
    ],
    content: [
      "Nhà hàng Buffet Vân Sơn trên đỉnh núi là điểm dừng chân ẩm thực lý tưởng sau hành trình chiêm bái.",
      "Thực đơn buffet được thay đổi theo mùa, chuẩn bị công phu từ nguồn nguyên liệu tươi ngon nhất.",
      "Ngoài ra du khách còn có thể thưởng thức các món ăn vặt nổi tiếng như Bánh canh Trảng Bàng, Bò tơ Tây Ninh, Ốc núi và Mãng cầu ngọt thanh tại thị xã Tây Ninh.",
    ],
    tips: "💡 Tiết kiệm: Đặt Combo Vé Cáp + Buffet Vân Sơn giúp bạn tiết kiệm đến 15% so với mua lẻ từng dịch vụ.",
    actionText: "Xem chi tiết Tour",
    actionType: "tour",
  },
  {
    id: "meo-san-may-trang-phuc",
    category: "tips",
    title: "Bí kíp săn mây đỉnh núi & Trang phục chuẩn mực khi du lịch Tây Ninh",
    badge: "Kinh nghiệm du khách",
    image: "/guide/nui-ba-den-toan-canh-that.webp",
    images: [
      { url: "/guide/nui-ba-den-toan-canh-that.webp", caption: "Biển mây trắng xóa phủ tràn đỉnh núi" },
      { url: "/guide/quang-truong-dinh-nui.webp", caption: "Không gian thoáng đãng săn mây tại quảng trường" },
    ],
    summary: "Thời điểm vàng để bắt trọn hiện tượng biển mây bồng bềnh và hướng dẫn chuẩn bị trang phục phù hợp.",
    highlights: [
      "Săn mây: Từ 06h00 – 08h00 sáng các ngày mùa khô hoặc ngay sau cơn mưa rào",
      "Nhiệt độ đỉnh núi: Luôn thấp hơn chân núi từ 8 – 10°C, không khí mát lạnh quanh năm",
      "Trang phục: Kín đáo trang nghiêm khi đi chùa/chiêm bái; áo khoác mỏng, nón, giày thể thao mềm",
      "Văn hóa: Giữ yên tĩnh tại khu vực chiêm bái, giữ gìn vệ sinh môi trường cảnh quan",
    ],
    content: [
      "Núi Bà Đen nổi tiếng với các hiện tượng mây hiếm gặp như mây đĩa bay (mây nón), mây phượng hoàng và biển mây trắng xóa phủ tràn đỉnh núi.",
      "Để săn mây thành công, bạn nên đi chuyến cáp treo sớm nhất lúc 5h30 - 6h00 sáng.",
      "Nên chuẩn bị sẵn giày thể thao ôm chân để thoải mái di chuyển qua các bậc thang chiêm bái và mang theo áo khoác nhẹ vì đỉnh núi gió nhiều và se lạnh về chiều tối.",
    ],
    tips: "💡 Lưu ý quan trọng: Chuẩn bị sạc dự phòng vì cảnh đẹp đỉnh núi sẽ khiến bạn chụp ảnh liên tục đấy!",
  },
  {
    id: "lich-trinh-goi-y-1-2-ngay",
    category: "itinerary",
    title: "Lịch trình gợi ý: Khám phá trọn vẹn Tây Ninh 1 ngày & 2 ngày 1 đêm",
    badge: "Lịch trình tối ưu",
    image: "/tour.webp",
    summary: "Thiết kế hành trình phù hợp cho cả đi trong ngày và nghỉ đêm khám phá Tây Ninh.",
    highlights: [
      "Lịch trình 1 ngày: Chinh phục Đỉnh Núi Bà Đen -> Viếng Chùa Bà -> Tòa Thánh Tây Ninh -> Thưởng thức Bánh canh Trảng Bàng",
      "Lịch trình 2 ngày 1 đêm: Ngày 1 (Nội thành, Tòa Thánh, Chùa Gò Kén, chợ đêm) - Ngày 2 (Núi Bà Đen, Hồ Dầu Tiếng, Tháp Bình Thạnh)",
      "Kết hợp ngắm hoàng hôn Hồ Dầu Tiếng & săn mây đỉnh núi Bà Đen",
    ],
    content: [
      "Dù bạn chỉ có 1 ngày rảnh rỗi hay dành trọn vẹn cuối tuần 2 ngày 1 đêm, Tây Ninh luôn mang đến những trải nghiệm phong phú.",
      "Lịch trình gợi ý trên ứng dụng giúp bạn sắp xếp thời gian di chuyển hợp lý giữa các điểm, không bị gấp gáp.",
      "Bạn cũng có thể xem chi tiết mục Tour để tham khảo các mốc thời gian cụ thể.",
    ],
    tips: "💡 Đăng ký tư vấn: Bạn có thể nhấn nút Nhờ tư vấn Zalo để được gợi ý lịch trình riêng theo nhu cầu gia đình.",
    actionText: "Xem chi tiết Tour",
    actionType: "tour",
  },
  {
    id: "le-hoi-van-hoa-nui-ba-den",
    category: "attraction",
    title: "Lễ hội & Văn hóa truyền thống đặc sắc tại Núi Bà Đen",
    badge: "Lễ hội tâm linh",
    image: "/events/via-ba-linh-son.jpg",
    images: [
      { url: "/events/via-ba-linh-son.jpg", caption: "Không khí Lễ Vía Bà Linh Sơn Thánh Mẫu" },
      { url: "/guide/phat-tu-dang-huong-chua-ba.webp", caption: "Nghi thức dâng hương cầu an trang nghiêm" },
      { url: "/guide/nhac-nuoc-di-lac-that.jpg", caption: "Biểu diễn nghệ thuật & nhạc nước về đêm" },
    ],
    summary: "Khám phá không gian lễ hội tâm linh lớn bậc nhất miền Nam: Hội xuân Núi Bà, Lễ vía Bà Linh Sơn Thánh Mẫu, Lễ vía Di Lặc và Lễ dâng đèn.",
    highlights: [
      "Hội Xuân Núi Bà Đen (Mùng 4 - hết tháng Giêng): Mở đầu năm mới với hàng triệu lượt khách hành hương cầu an, chương trình nghệ thuật dân gian & bắn pháo hoa",
      "Lễ Vía Bà Linh Sơn Thánh Mẫu (Mùng 4-6 tháng 5 Âm lịch): Di sản văn hóa phi vật thể quốc gia với các nghi thức Trình thập cúng, Lễ tắm Bà, múa lân sư rồng",
      "Lễ Vía Đức Phật Di Lặc (Mùng 1 tháng Giêng): Cầu bình an, hỷ lạc đầu năm tại đại tượng Di Lặc sa thạch",
      "Nghi thức Dâng đèn hoa đăng Thứ 7 hàng tuần: Thắp sáng hàng ngàn ngọn hoa đăng lung linh cầu nguyện quốc thái dân an",
    ],
    content: [
      "Núi Bà Đen được mệnh danh là trung tâm hành hương tâm linh bậc nhất Nam Bộ, gắn liền với huyền thoại Linh Sơn Thánh Mẫu.",
      "Hàng năm, Khu du lịch Sun World diễn ra nhiều lễ hội quy mô lớn kết hợp nghi thức tôn giáo trang nghiêm cùng các hoạt động văn hóa nghệ thuật hiện đại.",
      "Du khách đến Núi Bà vào các dịp lễ hội không chỉ để cầu nguyện bình an, tài lộc mà còn được hòa mình vào không gian di sản văn hóa đặc sắc của vùng đất Thánh.",
    ],
    tips: "💡 Khuyên dùng: Nếu tham gia các ngày chính lễ, du khách nên đi cáp treo từ sớm (5h30 sáng) để có trải nghiệm thoải mái nhất.",
    actionText: "Xem Lịch Lễ hội",
    actionType: "map",
  },
  {
    id: "huong-dan-1-ngay-nui-ba-den",
    category: "itinerary",
    title: "Hướng dẫn trọn gói: Lịch trình 1 ngày (Chùa Bà trước -> Đỉnh Núi Bà Đen sau)",
    badge: "Lịch trình truyền thống",
    image: "/guide/chua-ba-chieu-toi.webp",
    images: [
      { url: "/guide/phat-tu-dang-huong-chua-ba.webp", caption: "Sáng: Viếng Linh Sơn Tiên Thạch Tự (Chùa Bà)" },
      { url: "/guide/quang-truong-dinh-nui.webp", caption: "Trưa: Nối cáp Tâm An tham quan Quảng trường Đỉnh" },
      { url: "/guide/tuong-phat-ba-chieu-toi.webp", caption: "Chiều: Chiêm bái Tượng Phật Bà Tây Bổ Đà Sơn" },
    ],
    summary: "Lịch trình chuẩn hành hương & trải nghiệm: Sáng viếng Chùa Bà 300 năm linh thiêng -> Trưa & chiều lên Đỉnh 986m chiêm bái Tượng Phật Bà, Tượng Di Lặc & ăn Buffet Vân Sơn.",
    highlights: [
      "07:30 - 08:10: Đến chân núi & Đi cáp Chùa Hang lên Quần thể Chùa Bà (5 phút)",
      "08:10 - 10:30: Viếng Linh Sơn Tiên Thạch Tự (Chùa Bà hơn 300 năm), dâng hương cầu an, viếng Hang Cậu & Chùa Hang",
      "10:30 - 10:45: Đi tuyến cáp Tâm An từ Chùa Bà nối thẳng lên Đỉnh Núi Bà Đen 986m",
      "10:45 - 11:45: Chiêm bái Tượng Phật Bà Tây Bổ Đà Sơn (72m) & Xem triển lãm Phật giáo 3D Mapping",
      "11:45 - 13:15: Thưởng thức Buffet Vân Sơn đỉnh núi (>80 món mặn/chay phong phú)",
      "13:15 - 15:30: Chiêm bái Đại tượng Phật Di Lặc sa thạch (36m), check-in mốc 986m, dạo Vườn Bách Hoa",
      "15:30 - 17:00: Ngắm mây núi / hoàng hôn, đi cáp Vân Sơn từ đỉnh thẳng xuống chân núi (8 phút). (Tối Thứ 7 ở lại dâng đèn hoa đăng)",
    ],
    content: [
      "Lịch trình đi Chùa Bà trước - Đỉnh núi sau là lựa chọn hành hương truyền thống được đông đảo du khách yêu thích. Buổi sáng sớm không khí Chùa Bà rất tĩnh mịch, mát mẻ và trang nghiêm để dâng hương cầu bình an.",
      "Điểm đặc biệt là du khách sử dụng Tuyến cáp Tâm An nối thẳng từ Chùa Bà lên Đỉnh Núi mà không cần phải đi xuống lại chân núi rồi mới đi lên.",
      "Du khách nên mua Gói Combo Cáp treo + Buffet Vân Sơn để vừa tối ưu chi phí vừa quét mã QR đi thẳng cổng nhanh chóng.",
    ],
    tips: "💡 Mẹo di chuyển: Đi cáp Chùa Hang (Lên Chùa) -> Cáp Tâm An (Nối lên Đỉnh) -> Cáp Vân Sơn (Trực tiếp xuống chân núi) là tuyến di chuyển 1 chiều cực kỳ mượt mà!",
    mapQuery: "Núi Bà Đen, Tây Ninh",
    actionText: "Đặt vé cáp treo QR",
    actionType: "ticket",
  },
  {
    id: "show-nhac-nuoc-dang-den-tay-bo-da-son",
    category: "attraction",
    title: "Show Nhạc Nước Di Lặc, Lễ Dâng Đăng & Tượng Phật Bà Tây Bổ Đà Sơn",
    badge: "Show diễn & Tâm linh đỉnh cao",
    image: "/guide/nhac-nuoc-di-lac-that.jpg",
    images: [
      { url: "/guide/nhac-nuoc-di-lac-that.jpg", caption: "Show Nhạc Nước bên Tượng Bồ Tát Di Lặc sa thạch 36m" },
      { url: "/guide/tuong-phat-ba-chieu-toi.webp", caption: "Đại tượng Phật Bà Tây Bổ Đà Sơn rực rỡ ánh đèn" },
      { url: "/guide/quang-truong-dinh-nui.webp", caption: "Quảng trường đỉnh núi nơi diễn ra Lễ Dâng Đèn" },
    ],
    summary: "Chiêm bái Tượng Phật Bà Tây Bổ Đà Sơn (72m), thưởng thức Show Nhạc Nước Di Lặc từ 17h00 và Lễ Dâng Đèn lung linh tối Thứ 7.",
    highlights: [
      "Tượng Phật Bà Tây Bổ Đà Sơn (72m): Đúc bằng 170 tấn đồng đỏ, Kỷ lục Tượng Phật bằng đồng cao nhất Châu Á trên đỉnh núi",
      "Show Nhạc Nước Tượng Di Lặc (Từ 17h00 hàng ngày): Trình diễn ánh sáng laser, âm thanh & công nghệ vòi phun 3D hiện đại quanh tượng Di Lặc sa thạch (36m) và thác nước 35m",
      "Nghi thức Dâng Đèn Hoa Đăng (Tối Thứ 7 hàng tuần): Diễn ra tại quảng trường dưới chân Tượng Phật Bà, du khách tự tay viết lời nguyện ước & thả đèn lung linh",
      "Khung giờ show nhạc nước: Mỗi suất diễn kéo dài 5 phút, giãn cách 15 phút giữa các suất",
    ],
    content: [
      "Đỉnh Núi Bà Đen hội tụ những kiệt tác tâm linh kỳ vĩ cùng các show trình diễn nghệ thuật đẳng cấp thế giới.",
      "Tượng Phật Bà Tây Bổ Đà Sơn đứng uy nghiêm giữa biển mây ngàn là biểu tượng tâm linh cầu bình an và may mắn.",
      "Vào cuối chiều từ 17h00, du khách được thưởng thức Show Nhạc Nước bên tượng Phật Di Lặc với sự kết hợp ảo diệu giữa ánh sáng laser, nước và âm nhạc.",
      "Đặc biệt vào mỗi tối Thứ 7, hàng ngàn ngọn hoa đăng tỏa sáng dưới chân đại tượng Phật Bà tạo nên không gian chữa lành thiêng liêng.",
    ],
    tips: "💡 Gợi ý trải nghiệm cuối tuần: Nên chọn chuyến đi chiều (15h30 lên đỉnh), chiêm bái Tượng Phật Bà -> xem Show Nhạc Nước 17h00 -> tham gia Lễ Dâng Đăng tối Thứ 7!",
    mapQuery: "Đỉnh Núi Bà Đen, Tây Ninh",
    actionText: "Xem trên Google Maps",
    actionType: "map",
  },
];

export const guideFaqs: GuideFaq[] = [
  {
    id: "faq-ve-tre-em",
    category: "cable",
    question: "Vé cáp treo dành cho trẻ em tính theo độ cao hay tuổi?",
    answer: "Vé cáp treo Sun World Ba Den Mountain được tính theo độ cao: Trẻ em dưới 1m00 được miễn phí hoàn toàn. Trẻ em từ 1m00 đến 1m40 áp dụng giá vé trẻ em. Trẻ em trên 1m40 tính giá vé người lớn.",
  },
  {
    id: "faq-ve-online",
    category: "cable",
    question: "Mua vé cáp treo online có lợi ích gì và sử dụng thế nào?",
    answer: "Khi đặt vé online qua Zalo 0584.556.556 hoặc nuibaden.lnm.vn, bạn sẽ nhận được mã QR code chính hãng trên điện thoại. Khi đến khu du lịch, bạn đi thẳng đến cổng soát vé cáp treo và quét mã QR để vào, không cần xếp hàng chờ đợi mua vé giấy tại quầy.",
  },
  {
    id: "faq-gio-mo-cua",
    category: "cable",
    question: "Cáp treo Sun World Núi Bà Đen hoạt động đến mấy giờ?",
    answer: "Vào ngày thường (Thứ 2 - Thứ 6), cáp treo hoạt động từ 06h00 đến 20h00. Vào cuối tuần (Thứ 7 & Chủ Nhật) và các ngày Lễ/Tết, tuyến cáp hoạt động từ 05h30 đến 21h00.",
  },
  {
    id: "faq-do-an-len-nui",
    category: "tips",
    question: "Có được phép mang đồ ăn, nước uống lên đỉnh núi không?",
    answer: "Du khách được mang theo nước uống cá nhân và đồ ăn nhẹ. Tuy nhiên hãy giữ gìn vệ sinh chung, bỏ rác đúng nơi quy định. Trên đỉnh núi có sẵn nhà hàng Buffet Vân Sơn và các kiosk ẩm thực phục vụ du khách.",
  },
  {
    id: "faq-trang-phuc-dieu-kien",
    category: "tips",
    question: "Nên mặc trang phục gì khi tham quan chiêm bái Núi Bà Đen?",
    answer: "Khi vào khu vực Chùa Bà và chiêm bái các công trình Phật giáo, du khách nên mặc trang phục lịch sự, kín đáo (áo có tay, quần/váy qua đầu gối). Nên đi giày thể thao mềm và mang theo áo khoác nhẹ vì đỉnh núi lộng gió và mát lạnh.",
  },
  {
    id: "faq-dang-den-hoa-dang",
    category: "attraction",
    question: "Lễ dâng đèn hoa đăng trên đỉnh núi diễn ra khi nào?",
    answer: "Lễ dâng đèn hoa đăng thiêng liêng diễn ra định kỳ vào buổi tối Thứ 7 hàng tuần và các ngày lễ lớn trong năm trên đỉnh Núi Bà Đen. Du khách có thể tự tay viết lời nguyện ước và thả hoa đăng tại quảng trường đỉnh núi.",
  },
];

export type TicketPriceTabId = "promo" | "main" | "buffet" | "after17" | "special";

export const ticketPriceGroups: Record<
  TicketPriceTabId,
  {
    label: string;
    subtitle: string;
    items: Array<{
      name: string;
      sub?: string;
      adult: string;
      child: string;
      badge?: string;
    }>;
  }
> = {
  promo: {
    label: "Ưu đãi 200k",
    subtitle: "Tri ân du khách – Ghé Núi Bà mùa lễ hội cuối năm (19/12 – 31/12/2026)",
    items: [
      {
        name: "Combo Cáp treo Lên Chùa & Đỉnh Núi",
        sub: "Ưu đãi đặc biệt áp dụng từ 19/12 – 31/12/2026 · Đặt qua Zalo đầu trang",
        adult: "200.000đ",
        child: "19–31/12",
        badge: "Hot 200k",
      },
      {
        name: "Mùa lễ tạ cuối năm linh thiêng",
        sub: "Chiêm bái Quần thể Chùa Bà & Tượng Phật Bà Tây Bổ Đà Sơn",
        adult: "19/12 – 31/12",
        child: "Hàng ngày",
      },
      {
        name: "4 phiên Chợ Lá Bà Đen",
        sub: "Trải nghiệm văn hóa Chợ Lá độc đáo trên đỉnh núi",
        adult: "26–27/12",
        child: "31/12–01/01",
      },
      {
        name: "Countdown đón năm mới 2027",
        sub: "Chương trình nghệ thuật & pháo hoa rực rỡ đón năm mới",
        adult: "Tối 31/12",
        child: "2026",
      },
    ],
  },
  main: {
    label: "Vé chính",
    subtitle: "Áp dụng từ 30/11/2026 · Vé trẻ em tính theo chiều cao 1m–1m4",
    items: [
      {
        name: "Vé Combo Cáp Đỉnh + Chùa",
        sub: "Cable Car to Peak + Pagoda · Khứ hồi hai khu vực",
        adult: "650.000đ",
        child: "500.000đ",
        badge: "Phổ biến nhất",
      },
      {
        name: "Vé tuyến cáp Đỉnh Vân Sơn",
        sub: "Khứ hồi lên thẳng Đỉnh 986m (8 phút)",
        adult: "450.000đ",
        child: "350.000đ",
      },
      {
        name: "Vé tuyến cáp Chùa Hang (2 chiều)",
        sub: "Khứ hồi lên Quần thể Chùa Bà",
        adult: "250.000đ",
        child: "150.000đ",
      },
      {
        name: "Vé tuyến cáp Chùa Hang (1 chiều)",
        sub: "Lượt lên hoặc xuống Chùa Bà",
        adult: "150.000đ",
        child: "100.000đ",
      },
      {
        name: "Vé tuyến cáp Tâm An",
        sub: "Kết nối khu Chùa Bà ↔ Đỉnh Núi",
        adult: "450.000đ",
        child: "350.000đ",
      },
      {
        name: "Vé Buffet trưa đỉnh núi",
        sub: "Nhà hàng Buffet Vân Sơn hơn 80 món",
        adult: "300.000đ",
        child: "200.000đ",
      },
      {
        name: "Vé vào cổng Khu du lịch",
        sub: "Entrance Ticket",
        adult: "10.000đ",
        child: "5.000đ",
      },
    ],
  },
  buffet: {
    label: "Combo + Buffet",
    subtitle: "Combo Cáp treo + Buffet trưa (giá theo ngày trong tuần & cuối tuần)",
    items: [
      {
        name: "Combo Vân Sơn + Chùa Hang + Buffet (T2 – T6)",
        sub: "Thứ 2 – Thứ 6 · Trọn gói Đỉnh + Chùa + Buffet",
        adult: "800.000đ",
        child: "600.000đ",
        badge: "Tiết kiệm",
      },
      {
        name: "Combo Vân Sơn + Chùa Hang + Buffet (T7 – CN)",
        sub: "Thứ 7 – Chủ Nhật · Trọn gói Đỉnh + Chùa + Buffet",
        adult: "850.000đ",
        child: "650.000đ",
      },
      {
        name: "Combo Cáp Đỉnh Vân Sơn + Buffet (T2 – T6)",
        sub: "Thứ 2 – Thứ 6 · Khứ hồi Đỉnh 986m + Buffet",
        adult: "650.000đ",
        child: "450.000đ",
      },
      {
        name: "Combo Cáp Đỉnh Vân Sơn + Buffet (T7 – CN)",
        sub: "Thứ 7 – Chủ Nhật · Khứ hồi Đỉnh 986m + Buffet",
        adult: "700.000đ",
        child: "500.000đ",
      },
    ],
  },
  after17: {
    label: "Vé sau 17h",
    subtitle: "Ưu đãi trải nghiệm hoàng hôn, Show Nhạc Nước & Lễ Dâng Đăng buổi tối",
    items: [
      {
        name: "Vé tuyến cáp Đỉnh Vân Sơn (sau 17h)",
        sub: "Ngắm hoàng hôn & Show Nhạc Nước Di Lặc",
        adult: "300.000đ",
        child: "200.000đ",
        badge: "Ưu đãi tối",
      },
      {
        name: "Vé tuyến cáp Chùa Hang 2 chiều (sau 17h)",
        sub: "Hành hương Chùa Bà buổi chiều tối",
        adult: "150.000đ",
        child: "100.000đ",
      },
      {
        name: "Vé tuyến cáp Tâm An (sau 17h)",
        sub: "Di chuyển giữa Chùa Bà & Đỉnh",
        adult: "300.000đ",
        child: "200.000đ",
      },
      {
        name: "Combo Cáp Đỉnh Vân Sơn + Chùa Hang (sau 17h)",
        sub: "Tham quan cả 2 khu vực sau 17h",
        adult: "400.000đ",
        child: "300.000đ",
      },
      {
        name: "Combo Đỉnh Vân Sơn + Ẩm thực 17h",
        sub: "Cáp Đỉnh 986m + suất ẩm thực tối",
        adult: "400.000đ",
        child: "300.000đ",
      },
      {
        name: "Combo Đỉnh + Chùa Hang + Ẩm thực 17h",
        sub: "Trọn gói tối hai khu + ẩm thực",
        adult: "500.000đ",
        child: "400.000đ",
      },
    ],
  },
  special: {
    label: "Dân Tây Ninh & Đặc thù",
    subtitle: "Vé người dân Tây Ninh (cần giấy tờ thường trú), WOW PASS & Vé năm",
    items: [
      {
        name: "Dân Tây Ninh · Combo Đỉnh + Chùa Hang",
        sub: "Áp dụng hộ khẩu thường trú Tây Ninh",
        adult: "600.000đ",
        child: "400.000đ",
        badge: "Địa phương",
      },
      {
        name: "Dân Tây Ninh · Tuyến cáp Đỉnh Vân Sơn",
        sub: "Cáp khứ hồi lên Đỉnh 986m",
        adult: "400.000đ",
        child: "300.000đ",
      },
      {
        name: "Dân Tây Ninh · Tuyến Chùa Hang (2 chiều)",
        sub: "Cáp khứ hồi lên Chùa Bà",
        adult: "200.000đ",
        child: "120.000đ",
      },
      {
        name: "Dân Tây Ninh · Tuyến cáp Tâm An",
        sub: "Kết nối Chùa Bà ↔ Đỉnh",
        adult: "400.000đ",
        child: "300.000đ",
      },
      {
        name: "Lối đi ưu tiên (WOW PASS)",
        sub: "Mua thêm ngoài vé cáp treo · Không phải chờ hàng",
        adult: "+300.000đ",
        child: "+300.000đ",
      },
      {
        name: "Vé Năm (Unlimited Cable Car Card)",
        sub: "Từ 5 thẻ: 2.375.000đ/thẻ · Gia hạn liên tiếp: 2.250.000đ/thẻ",
        adult: "2.500.000đ/thẻ",
        child: "Mua < 5 thẻ",
      },
    ],
  },
};
