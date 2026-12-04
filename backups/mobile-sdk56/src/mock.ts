import type { IconName } from './ui';

export const categories: {label: string; icon: IconName; accent?: boolean}[] = [
  {label:'Y tế',icon:'plus'}, {label:'Cứu hộ xe',icon:'car',accent:true},
  {label:'Gia đình',icon:'home'}, {label:'Khẩn cấp',icon:'bolt',accent:true},
];
export const levels = ['Thấp','Vừa','Cao','Khẩn cấp'] as const;
export type Level = typeof levels[number];
export type SupportRequest = {
  id: string; title: string; description: string; category: string; level: Level;
  distance: number; status: string; own: boolean;
};
export const initialRequests: SupportRequest[] = [
  {id:'GC-001',title:'Hỗ trợ y tế',description:'Cần hỗ trợ cơ bản tại khu vực minh họa.',category:'Y tế',level:'Cao',distance:1.2,status:'Đang điều phối',own:true},
  {id:'GC-002',title:'Cứu hộ xe gặp sự cố',description:'Xe gặp trục trặc tại khu vực lân cận.',category:'Cứu hộ xe',level:'Vừa',distance:2.5,status:'Cần hỗ trợ',own:false},
];
export const notifications = [
  {id:'request', title:'Yêu cầu hỗ trợ mới', text:'Có một yêu cầu mới ở khu vực minh họa.', icon:'plus', unread:true},
  {id:'dispatch', title:'Đã điều phối hỗ trợ', text:'Yêu cầu mẫu đã được điều phối.', icon:'car', unread:true},
  {id:'trust', title:'Niềm tin cộng đồng', text:'Tìm hiểu mạng lưới tin cậy.', icon:'shield', unread:false},
  {id:'arrival', title:'Đang đến hỗ trợ', text:'Tình nguyện viên đang đến khu vực hẹn.', icon:'pin', unread:false},
  {id:'review', title:'Có đánh giá mới', text:'Bạn đã nhận đánh giá mô phỏng.', icon:'star', unread:false},
] as const;
