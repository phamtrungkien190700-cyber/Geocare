import type { DieuPhoiHoTro, LoaiHoTro, NguoiDung, YeuCauHoTro } from "../types/geocare";

const demoTime = "2026-01-01T09:41:00+07:00";
export const demoAddress = "128 Pasteur, Bến Nghé";
export const demoComment = "Anh Minh rất nhiệt tình, hỗ trợ nhanh.\nCảm ơn anh và cộng đồng GeoCare!";
export const feedbackLabels = ["Tận tâm", "Đúng giờ", "Chuyên nghiệp"] as const;
export const trustDelta = (stars: number) => stars >= 4 ? 2 : 0;

// All identities and records are fictional fixture values for the Figma demo.
export const demoVolunteer: NguoiDung = {
  ma_nguoi_dung: "demo-volunteer",
  ho_ten: "Nguyễn Hoàng Minh",
  vai_tro: "volunteer",
  trang_thai_xac_thuc: "verified",
  diem_uy_tin: 98,
  trang_thai_san_sang: true,
  ngay_tao: demoTime,
};

export const supportTypes: (LoaiHoTro & { english: string; icon: string })[] = [
  { ma_loai_ho_tro: "medical", ten_loai_ho_tro: "Y tế", english: "Medical", mo_ta: "Hỗ trợ y tế", trang_thai: "active", icon: "7e48c.svg" },
  { ma_loai_ho_tro: "vehicle", ten_loai_ho_tro: "Cứu hộ xe", english: "Vehicle rescue", mo_ta: "Sửa xe", trang_thai: "active", icon: "e0351.svg" },
  { ma_loai_ho_tro: "household", ten_loai_ho_tro: "Gia đình", english: "Household", mo_ta: "Hỗ trợ gia đình", trang_thai: "active", icon: "fc3dc.svg" },
  { ma_loai_ho_tro: "urgent", ten_loai_ho_tro: "Khẩn cấp", english: "Urgent", mo_ta: "Hỗ trợ khẩn cấp", trang_thai: "active", icon: "b2e6e.svg" },
];

export const initialRequest: YeuCauHoTro = {
  ma_yeu_cau: "GC-2084",
  ma_nguoi_yeu_cau: "demo-requester",
  ma_loai_ho_tro: "vehicle",
  tieu_de: "Xe máy bị hỏng giữa đường",
  mo_ta_chi_tiet: "Xe không khởi động được. Mình đang ở trước\nsố 128 Pasteur, cần hỗ trợ kiểm tra xe.",
  vi_do: 0,
  kinh_do: 0,
  dia_chi_su_vu: `${demoAddress}, Quận 1`,
  muc_do_khan_cap: "high",
  trang_thai_yeu_cau: "draft",
  thoi_gian_tao: demoTime,
};

export const demoDispatch: DieuPhoiHoTro = {
  ma_dieu_phoi: "demo-dispatch",
  ma_yeu_cau: initialRequest.ma_yeu_cau,
  ma_tnv: demoVolunteer.ma_nguoi_dung,
  khoang_cach_km: 1.2,
  thoi_gian_gui: demoTime,
  thoi_gian_nhan: demoTime,
  trang_thai_dieu_phoi: "en-route",
};
