import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { demoAddress, demoDispatch, demoVolunteer, feedbackLabels, initialRequest, supportTypes, trustDelta } from "../mocks/geocare";
import type { BaoLanhTinCay, DanhGia, YeuCauHoTro } from "../types/geocare";

interface DemoState {
  address: string;
  draft: YeuCauHoTro;
  category: (typeof supportTypes)[number];
  message: string;
  change: (updates: Partial<YeuCauHoTro>) => void;
  announce: (message: string) => void;
  startRequest: (category?: string) => void;
  saveReview: (stars: number, comment: string, feedback: number[], guarantor: boolean) => void;
}

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(initialRequest);
  const [message, setMessage] = useState("");
  const [, setResult] = useState<{ review: DanhGia; guarantor?: BaoLanhTinCay }>();
  const timer = useRef<number | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function announce(next: string) {
    window.clearTimeout(timer.current);
    setMessage(next);
    if (next) timer.current = window.setTimeout(() => setMessage(""), 3200);
  }

  function change(updates: Partial<YeuCauHoTro>) {
    setDraft((previous) => ({ ...previous, ...updates }));
  }

  function startRequest(category?: string) {
    announce("");
    setDraft((previous) => {
      const current = previous.trang_thai_yeu_cau === "completed" ? initialRequest : previous;
      return {
        ...current,
        ma_loai_ho_tro: category ?? current.ma_loai_ho_tro,
        muc_do_khan_cap: category === "urgent" ? "emergency" : current.muc_do_khan_cap,
        trang_thai_yeu_cau: "draft",
      };
    });
    navigate("/yeu-cau");
  }

  function saveReview(stars: number, comment: string, feedback: number[], guarantor: boolean) {
    const timestamp = new Date().toISOString();
    setResult({
      review: {
        ma_danh_gia: "demo-review",
        ma_dieu_phoi: demoDispatch.ma_dieu_phoi,
        ma_nguoi_danh_gia: draft.ma_nguoi_yeu_cau,
        ma_nguoi_bi_danh_gia: demoVolunteer.ma_nguoi_dung,
        so_sao: stars,
        nhan_xet: [...feedback.map((index) => feedbackLabels[index]), comment].filter(Boolean).join("\n"),
        diem_uy_tin_cong_tru: trustDelta(stars),
        thoi_gian_danh_gia: timestamp,
      },
      guarantor: guarantor ? {
        ma_bao_lanh: "demo-guarantor",
        ma_nguoi_bao_lanh: draft.ma_nguoi_yeu_cau,
        ma_nguoi_duoc_bao_lanh: demoVolunteer.ma_nguoi_dung,
        muc_do_tin_cay: stars,
        moi_quan_he: "Hỗ trợ cộng đồng",
        trang_thai: "pending",
        ngay_thiet_lap: timestamp,
      } : undefined,
    });
  }

  return (
    <DemoContext.Provider value={{
      address: draft.dia_chi_su_vu === initialRequest.dia_chi_su_vu ? demoAddress : draft.dia_chi_su_vu,
      category: supportTypes.find((item) => item.ma_loai_ho_tro === draft.ma_loai_ho_tro) ?? supportTypes[1],
      draft, message, announce, change, startRequest, saveReview,
    }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoProvider is required");
  return context;
}
