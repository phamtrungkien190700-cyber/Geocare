import { DeviceChrome } from "../../components/common/DeviceChrome";
import { StreetCanvas } from "../../features/locations/StreetCanvas";
import { PannableMap } from "../locations/PannableMap";
import { assetUrl } from "../../utils/assetUrl";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDemo } from "../../contexts/DemoContext";
import { demoVolunteer } from "../../mocks/geocare";

export default function DispatchPage() {
  const navigate = useNavigate();
  const { address, announce, category, change, draft } = useDemo();
  const [options, setOptions] = useState(false);

  function complete() {
    change({ trang_thai_yeu_cau: "completed" });
    announce("");
    navigate("/danh-gia");
  }

  return (
    <div className="screen-01-geocare-home-map-2">
      <PannableMap>
        <StreetCanvas />
        <div className="street-network-88">
          <img className="artwork-4" src={assetUrl("e1978.svg")} alt="" draggable={false} />
        </div>
        <div className="gps-accuracy-halo-127">
          <img className="artwork-4" src={assetUrl("ea8cb.svg")} alt="" draggable={false} />
        </div>
        <div className="your-gps-location-128">
          <img className="artwork-4" src={assetUrl("7f205.svg")} alt="" draggable={false} />
        </div>
        <div className="your-location-label-132" />
        <p className="caption-133">{"Vị trí của bạn"}</p>
        <div className="assigned-volunteer-gps-545">
          <div className="volunteer-en-route-546">
            <img className="artwork-4" src={assetUrl("c5495.svg")} alt="" draggable={false} />
          </div>
        </div>
        <div className="live-estimated-arrival-549">
          <p className="caption-550">{"5 phút"}</p>
          <p className="caption-551">{"1,2 km · đang đến"}</p>
        </div>
      </PannableMap>
      <div className="device-chrome-199 map-overlay">
        <button className="back-to-request-553" type="button" aria-label="Quay lại yêu cầu" onClick={() => navigate('/yeu-cau')}>
          <span className="back-554">
            <img className="artwork-4" src={assetUrl("ef46f.svg")} alt="" draggable={false} />
          </span>
        </button>
        <p className="caption-556">{"Theo dõi hỗ trợ"}</p>
        <p className="caption-557">{`#${draft.ma_yeu_cau}  ·  ${category.ten_loai_ho_tro}`}</p>
        <button className="more-request-options-558" type="button" aria-label="Tùy chọn yêu cầu" onClick={() => setOptions((value) => !value)} aria-expanded={options}>
          <span className="layer-559">{"···"}</span>
        </button>
        <div className="address-search-dia-chi-su-vu-148">
          <div className="incident-address-149">
            <img className="artwork-4" src={assetUrl("9c3e5.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-152">{"VỊ TRÍ CỦA BẠN"}</p>
          <p className="caption-153">
            {address}
          </p>
          <button className="change-address-154" type="button" aria-label="Vị trí sự vụ" onClick={() => announce(address)}>
            <img className="artwork-4" src={assetUrl("5e6e9.svg")} alt="" draggable={false} />
          </button>
        </div>
        <div className="live-dispatch-bottom-sheet-568">
          <div className="sheet-handle-165" />
          <p className="caption-570">{"Minh đang đến"}</p>
          <div className="arrival-time-571">
            <p className="caption-572">{"5 phút"}</p>
          </div>
          <p className="caption-573">{"Cách bạn 1,2 km  ·  Dự kiến 09:46"}</p>
          <div className="dispatch-status-trang-thai-dieu-phoi-574">
            <div className="completed-progress-575" />
            <div className="remaining-progress-576" />
            <div className="searching-status-577">
              <div className="step-complete-578">
                <img className="artwork-4" src={assetUrl("72a5d.svg")} alt="" draggable={false} />
              </div>
            </div>
            <p className="caption-580">{"Tìm TNV"}</p>
            <div className="accepted-status-581">
              <div className="step-complete-578">
                <img className="artwork-4" src={assetUrl("72a5d.svg")} alt="" draggable={false} />
              </div>
            </div>
            <p className="caption-584">{"Đã nhận"}</p>
            <div className="on-the-way-status-585">
              <div className="current-stage-586" />
            </div>
            <p className="caption-587">{"Đang đến"}</p>
            <button className="completed-status-588" type="button" aria-label="Hoàn tất hỗ trợ (mô phỏng)" onClick={complete}>
              <span className="not-yet-complete-589" />
            </button>
            <p className="caption-590">{"Hoàn tất"}</p>
          </div>
          <div className="assigned-volunteer-ky-nang-tnv-591">
            <div className="nguy-n-ho-ng-minh-portrait-592">
              <img className="artwork-236" src={assetUrl("4cd21.png")} alt="" draggable={false} />
            </div>
            <p className="caption-593">
              {demoVolunteer.ho_ten}
            </p>
            <div className="verified-badge-trang-thai-xac-thuc-594">
              <img className="artwork-4" src={assetUrl("6be85.svg")} alt="" draggable={false} />
            </div>
            <p className="caption-597">{"Đã xác thực"}</p>
            <div className="trust-score-diem-uy-tin-598">
              <div className="trust-shield-599">
                <img className="artwork-4" src={assetUrl("6be85.svg")} alt="" draggable={false} />
              </div>
              <p className="caption-602">{"98"}</p>
              <p className="caption-603">{"UY TÍN"}</p>
            </div>
            <div className="motorbike-repair-skill-604">
              <p className="caption-605">{"Sửa xe máy"}</p>
            </div>
            <div className="first-aid-skill-606">
              <p className="caption-607">{"Sơ cứu"}</p>
            </div>
            <p className="caption-608">{"46 lượt hỗ trợ"}</p>
          </div>
          <button className="call-volunteer-609" type="button" aria-label="Gọi điện" onClick={() => announce("Cuộc gọi minh họa. Không quay số thật.")}>
            <span className="call-610">
              <img className="artwork-4" src={assetUrl("7ffe7.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-612">{"Gọi điện"}</span>
          </button>
          <button className="chat-with-volunteer-613" type="button" aria-label="Nhắn tin" onClick={() => announce("Tin nhắn minh họa. Không gửi cho người dùng thật.")}>
            <span className="chat-614">
              <img className="artwork-4" src={assetUrl("b43ae.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-617">{"Nhắn tin"}</span>
          </button>
          <button className="trip-safety-618" type="button" aria-label="Chia sẻ hành trình" onClick={() => announce("Đây là hành trình minh họa.")}>
            <img className="artwork-4" src={assetUrl("6be85.svg")} alt="" draggable={false} />
          </button>
          <p className="caption-621">{"Chia sẻ hành trình an toàn"}</p>
        </div>
      </div>
      <DeviceChrome />
      {options && <div className="dispatch-options"><button type="button" onClick={complete}>Mô phỏng hoàn tất hỗ trợ</button></div>}
    </div>
  );
}
