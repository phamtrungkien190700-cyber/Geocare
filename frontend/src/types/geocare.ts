export type EntityId = string;
export type Urgency = "low" | "medium" | "high" | "emergency";

export interface NguoiDung {
  ma_nguoi_dung: EntityId;
  ho_ten: string;
  ngay_sinh?: string;
  gioi_tinh?: string;
  so_dien_thoai?: string;
  email?: string;
  cccd?: string;
  vai_tro: "requester" | "volunteer";
  trang_thai_xac_thuc: "pending" | "verified";
  diem_uy_tin: number;
  ban_kinh_hoat_dong_km?: number;
  trang_thai_san_sang: boolean;
  ngay_tao: string;
}

export interface ViTriNguoiDung {
  ma_vi_tri: EntityId;
  ma_nguoi_dung: EntityId;
  vi_do: number;
  kinh_do: number;
  dia_chi_mo_ta: string;
  la_vi_tri_hien_tai: boolean;
  thoi_gian_cap_nhat: string;
}

export interface BaoLanhTinCay {
  ma_bao_lanh: EntityId;
  ma_nguoi_bao_lanh: EntityId;
  ma_nguoi_duoc_bao_lanh: EntityId;
  muc_do_tin_cay: number;
  moi_quan_he: string;
  trang_thai: "pending" | "active" | "revoked";
  ngay_thiet_lap: string;
}

export interface KyNangTnv {
  ma_ky_nang: EntityId;
  ma_nguoi_dung: EntityId;
  ma_loai_ho_tro: EntityId;
  ten_ky_nang: string;
  trinh_do_kinh_nghiem: string;
  ngay_cap_nhat: string;
}

export interface LoaiHoTro {
  ma_loai_ho_tro: EntityId;
  ten_loai_ho_tro: string;
  mo_ta: string;
  trang_thai: "active" | "inactive";
}

export interface YeuCauHoTro {
  ma_yeu_cau: EntityId;
  ma_nguoi_yeu_cau: EntityId;
  ma_loai_ho_tro: EntityId;
  tieu_de: string;
  mo_ta_chi_tiet: string;
  vi_do: number;
  kinh_do: number;
  dia_chi_su_vu: string;
  muc_do_khan_cap: Urgency;
  trang_thai_yeu_cau: "draft" | "assigned" | "completed";
  thoi_gian_tao: string;
}

export interface DieuPhoiHoTro {
  ma_dieu_phoi: EntityId;
  ma_yeu_cau: EntityId;
  ma_tnv: EntityId;
  khoang_cach_km: number;
  thoi_gian_gui: string;
  thoi_gian_nhan?: string;
  thoi_gian_hoan_thanh?: string;
  trang_thai_dieu_phoi: "searching" | "accepted" | "en-route" | "completed";
  ghi_chu?: string;
}

export interface DanhGia {
  ma_danh_gia: EntityId;
  ma_dieu_phoi: EntityId;
  ma_nguoi_danh_gia: EntityId;
  ma_nguoi_bi_danh_gia: EntityId;
  so_sao: number;
  nhan_xet: string;
  diem_uy_tin_cong_tru: number;
  thoi_gian_danh_gia: string;
}
