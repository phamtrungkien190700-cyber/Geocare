import { DeviceChrome } from "../../components/common/DeviceChrome";
import { StreetCanvas } from "../../features/locations/StreetCanvas";
import { assetUrl } from "../../utils/assetUrl";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDemo } from "../../contexts/DemoContext";
import { supportTypes } from "../../mocks/geocare";

const inputStyle = { padding: "0 13px", fontSize: 13, fontWeight: 500 };

export default function RequestPage() {
  const navigate = useNavigate();
  const { address, announce, category, draft, change } = useDemo();
  const [editingAddress, setEditingAddress] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.tieu_de.trim() || !draft.mo_ta_chi_tiet.trim() || !draft.dia_chi_su_vu.trim()) {
      announce("Vui lòng nhập tiêu đề, mô tả và địa chỉ.");
      return;
    }
    change({ trang_thai_yeu_cau: "assigned" });
    navigate("/dieu-phoi");
  }

  return (
    <div className="screen-01-geocare-home-map-2">
      <div className="street-map-3" aria-hidden="true">
        <StreetCanvas />
        <div className="volunteer-search-radius-106">
          <img className="artwork-4" src={assetUrl("48c78.png")} alt="" draggable={false} />
        </div>
        <div className="active-volunteer-marker-107">
          <img className="artwork-4" src={assetUrl("20f61.svg")} alt="" draggable={false} />
        </div>
        <div className="volunteer-person-108">
          <img className="artwork-4" src={assetUrl("12a06.svg")} alt="" draggable={false} />
        </div>
        <div className="online-status-111">
          <img className="artwork-4" src={assetUrl("14aa0.svg")} alt="" draggable={false} />
        </div>
        <div className="active-volunteer-marker-112">
          <img className="artwork-4" src={assetUrl("20f61.svg")} alt="" draggable={false} />
        </div>
        <div className="volunteer-person-113">
          <img className="artwork-4" src={assetUrl("12a06.svg")} alt="" draggable={false} />
        </div>
        <div className="online-status-116">
          <img className="artwork-4" src={assetUrl("14aa0.svg")} alt="" draggable={false} />
        </div>
        <div className="active-volunteer-marker-117">
          <img className="artwork-4" src={assetUrl("20f61.svg")} alt="" draggable={false} />
        </div>
        <div className="volunteer-person-118">
          <img className="artwork-4" src={assetUrl("12a06.svg")} alt="" draggable={false} />
        </div>
        <div className="online-status-121">
          <img className="artwork-4" src={assetUrl("14aa0.svg")} alt="" draggable={false} />
        </div>
        <div className="active-volunteer-marker-122">
          <img className="artwork-4" src={assetUrl("20f61.svg")} alt="" draggable={false} />
        </div>
        <div className="volunteer-person-123">
          <img className="artwork-4" src={assetUrl("12a06.svg")} alt="" draggable={false} />
        </div>
        <div className="online-status-126">
          <img className="artwork-4" src={assetUrl("14aa0.svg")} alt="" draggable={false} />
        </div>
        <div className="gps-accuracy-halo-127">
          <img className="artwork-4" src={assetUrl("ea8cb.svg")} alt="" draggable={false} />
        </div>
        <div className="your-gps-location-128">
          <img className="artwork-4" src={assetUrl("7f205.svg")} alt="" draggable={false} />
        </div>
        <div className="your-location-label-132" />
        <p className="caption-133">{"Vị trí của bạn"}</p>
      </div>
      <div className="device-chrome-199">
        <div className="brand-header-135">
          <div className="geocare-symbol-136" />
          <div className="care-shield-137">
            <img className="artwork-4" src={assetUrl("952d7.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-140">{"GeoCare"}</p>
          <p className="caption-141">{"Luôn ở gần. Luôn sẻ chia."}</p>
          <div className="requester-role-142" />
          <p className="caption-143">{"NGƯỜI CẦN HỖ TRỢ"}</p>
          <div className="notifications-144">
            <div className="notification-bell-145">
              <img className="artwork-4" src={assetUrl("34f2f.svg")} alt="" draggable={false} />
            </div>
            <div className="unread-notification-147" />
          </div>
        </div>
        <div className="address-search-dia-chi-su-vu-148">
          <div className="incident-address-149">
            <img className="artwork-4" src={assetUrl("9c3e5.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-152">{"VỊ TRÍ CỦA BẠN"}</p>
          <p className="caption-153">
            {address}
          </p>
          <div className="change-address-154">
            <img className="artwork-4" src={assetUrl("5e6e9.svg")} alt="" draggable={false} />
          </div>
        </div>
        <div className="modal-backdrop-367" />
        <form className="create-support-request-bottom-sheet-368" aria-label="Tạo yêu cầu hỗ trợ" onSubmit={submit}>
          <div className="sheet-handle-369" />
          <p className="caption-370">{"Tạo yêu cầu hỗ trợ"}</p>
          <p className="caption-167">{"Cho cộng đồng biết bạn đang cần gì."}</p>
          <button className="close-request-form-372" type="button" aria-label="Đóng" onClick={() => navigate('/')}>
            <span className="close-373">
              <img className="artwork-4" src={assetUrl("3117b.svg")} alt="" draggable={false} />
            </span>
          </button>
          <p className="caption-375">{"Tiêu đề yêu cầu"}</p>
          <input className="request-title-tieu-de-376" aria-label="Tiêu đề yêu cầu" style={inputStyle} required maxLength={150} value={draft.tieu_de} onChange={(event) => change({ tieu_de: event.target.value })} />
          <p className="caption-378">{"Mô tả chi tiết"}</p>
          <textarea className="detailed-description-mo-ta-chi-tiet-379" aria-label="Mô tả chi tiết" required maxLength={1000} value={draft.mo_ta_chi_tiet} onChange={(event) => change({ mo_ta_chi_tiet: event.target.value })} />
          <p className="caption-381">{"Loại hỗ trợ"}</p>
          <div className="category-selector-ma-loai-ho-tro-382">
            <div className="selected-category-icon-383" />
            <div className="vehicle-rescue-384">
              <img className="artwork-4" src={assetUrl(category.icon)} alt="" draggable={false} />
            </div>
            <p className="caption-386">
              {category.ten_loai_ho_tro}
            </p>
            <p className="caption-387">
              {category.english}
            </p>
            <div className="choose-support-category-388">
              <img className="artwork-4" src={assetUrl("d7417.svg")} alt="" draggable={false} />
            </div>
            <select className="category-hit-area" aria-label="Loại hỗ trợ" value={draft.ma_loai_ho_tro} onChange={(event) => change({ ma_loai_ho_tro: event.target.value })}>{supportTypes.map((item) => <option key={item.ma_loai_ho_tro} value={item.ma_loai_ho_tro}>{item.ten_loai_ho_tro}</option>)}</select>
          </div>
          <p className="caption-390">{"Mức độ khẩn cấp"}</p>
          <p className="caption-391">{"Chọn 1 mức độ"}</p>
          <button className="urgency-low-muc-do-khan-cap-392" type="button" aria-label="Thấp" onClick={() => change({ muc_do_khan_cap: "low" })} aria-pressed={draft.muc_do_khan_cap === "low"} data-urgency="low">
            <span className="layer-393" style={{ color: draft.muc_do_khan_cap === "low" ? "white" : "inherit" }}>{"Thấp"}</span>
          </button>
          <button className="urgency-medium-muc-do-khan-cap-394" type="button" aria-label="Vừa" onClick={() => change({ muc_do_khan_cap: "medium" })} aria-pressed={draft.muc_do_khan_cap === "medium"} data-urgency="medium">
            <span className="layer-395" style={{ color: draft.muc_do_khan_cap === "medium" ? "white" : "inherit" }}>{"Vừa"}</span>
          </button>
          <button className="urgency-high-muc-do-khan-cap-396" type="button" aria-label="Cao" onClick={() => change({ muc_do_khan_cap: "high" })} aria-pressed={draft.muc_do_khan_cap === "high"} data-urgency="high">
            <span className="layer-397" style={{ color: draft.muc_do_khan_cap === "high" ? "white" : "inherit" }}>{"Cao"}</span>
          </button>
          <button className="urgency-emergency-muc-do-khan-cap-398" type="button" aria-label="Khẩn cấp" onClick={() => change({ muc_do_khan_cap: "emergency" })} aria-pressed={draft.muc_do_khan_cap === "emergency"} data-urgency="emergency">
            <span className="emergency-alert-399">
              <img className="artwork-4" src={assetUrl("4a38a.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-401" style={{ color: draft.muc_do_khan_cap === "emergency" ? "white" : "inherit" }}>{"Khẩn cấp"}</span>
          </button>
          <div className="auto-detected-address-dia-chi-su-vu-402">
            <div className="gps-address-403">
              <img className="artwork-4" src={assetUrl("a020a.svg")} alt="" draggable={false} />
            </div>
            <p className="caption-406">
              {draft.dia_chi_su_vu}
            </p>
            <p className="caption-407">{"Đã lấy vị trí GPS chính xác"}</p>
            <button className="layer-408" type="button" aria-label="Sửa địa chỉ" onClick={() => setEditingAddress(true)}>{"Sửa"}</button>
            {editingAddress && <input autoFocus className="address-editor" aria-label="Địa chỉ sự vụ" value={draft.dia_chi_su_vu} required onChange={(event) => change({ dia_chi_su_vu: event.target.value })} onBlur={() => setEditingAddress(false)} />}
          </div>
          <button className="submit-support-request-409" type="submit">
            <span className="layer-410">{"Gửi yêu cầu hỗ trợ"}</span>
            <span className="send-request-411">
              <img className="artwork-4" src={assetUrl("217f0.svg")} alt="" draggable={false} />
            </span>
          </button>
          <div className="location-privacy-413">
            <img className="artwork-4" src={assetUrl("6be85.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-416">{"Vị trí chỉ chia sẻ với TNV nhận hỗ trợ"}</p>
        </form>
      </div>
      <DeviceChrome />
    </div>
  );
}
