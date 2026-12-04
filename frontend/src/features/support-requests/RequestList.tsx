import { Link, useLocation } from "react-router-dom";
import { useDemo } from "../../contexts/DemoContext";
import type { YeuCauHoTro } from "../../types/geocare";

const requestStages = {
  draft: { label: "Bản nháp", action: "Tiếp tục soạn", route: "/yeu-cau" },
  assigned: { label: "Đang điều phối", action: "Theo dõi hỗ trợ", route: "/dieu-phoi" },
  completed: { label: "Đã hoàn tất", action: "Xem đánh giá", route: "/danh-gia" },
} satisfies Record<YeuCauHoTro["trang_thai_yeu_cau"], { label: string; action: string; route: string }>;

export function RequestList() {
  const { draft, category } = useDemo();
  const { pathname } = useLocation();
  const stage = requestStages[draft.trang_thai_yeu_cau];

  return (
    <section aria-labelledby="request-list-heading">
      <div className="requests-heading">
        <h2 id="request-list-heading">Yêu cầu hỗ trợ</h2>
        <span>Mô phỏng</span>
      </div>
      <ul className="requests-list">
        <li>
          <div className="request-meta">
            <span>#{draft.ma_yeu_cau}</span>
            <span className="request-stage">{stage.label}</span>
          </div>
          <h3>{draft.tieu_de.trim() || "Yêu cầu chưa có tiêu đề"}</h3>
          <p className="request-category">{category.ten_loai_ho_tro}</p>
          <p className="request-address">{draft.dia_chi_su_vu}</p>
          {pathname === stage.route ? (
            <Link className="request-link" to="/">Về bản đồ</Link>
          ) : (
            <Link className="request-link" to={stage.route}>{stage.action}</Link>
          )}
        </li>
      </ul>
    </section>
  );
}
