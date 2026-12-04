import { useState } from "react";
import { DeviceChrome } from "../components/common/DeviceChrome";
import { PannableMap } from "../features/locations/PannableMap";
import { StreetCanvas } from "../features/locations/StreetCanvas";
import { assetUrl } from "../utils/assetUrl";
import { useDemo } from "../contexts/DemoContext";

export default function HomePage() {
  const { address, announce, startRequest } = useDemo();
  const [mapVersion, setMapVersion] = useState(0);

  return (
    <div className="screen-01-geocare-home-map-2">
      <PannableMap key={mapVersion}>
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
      </PannableMap>
      <div className="device-chrome-199 map-overlay">
        <div className="brand-header-135">
          <div className="geocare-symbol-136" />
          <div className="care-shield-137">
            <img className="artwork-4" src={assetUrl("952d7.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-140">{"GeoCare"}</p>
          <p className="caption-141">{"Luôn ở gần. Luôn sẻ chia."}</p>
          <div className="requester-role-142" />
          <p className="caption-143">{"NGƯỜI CẦN HỖ TRỢ"}</p>
          <button className="notifications-144" type="button" aria-label="Thông báo" onClick={() => announce("Bạn chưa có thông báo mới.")}>
            <span className="notification-bell-145">
              <img className="artwork-4" src={assetUrl("34f2f.svg")} alt="" draggable={false} />
            </span>
            <span className="unread-notification-147" />
          </button>
        </div>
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
        <div className="nearby-volunteers-156">
          <div className="active-dot-157" />
          <p className="caption-158">{"12 TNV sẵn sàng trong 2 km"}</p>
        </div>
        <button className="locate-me-159" type="button" aria-label="Vị trí hiện tại" onClick={() => setMapVersion((value) => value + 1)}>
          <span className="current-gps-160">
            <img className="artwork-4" src={assetUrl("f9881.svg")} alt="" draggable={false} />
          </span>
        </button>
        <div className="quick-support-bottom-sheet-164">
          <div className="sheet-handle-165" />
          <p className="caption-166">{"Bạn cần hỗ trợ gì?"}</p>
          <p className="caption-167">{"Chọn nhu cầu. Kết nối người sẵn sàng."}</p>
          <button className="support-category-medical-168" type="button" aria-label="Y tế" onClick={() => startRequest("medical")}>
            <span className="medical-icon-169">
              <img className="artwork-4" src={assetUrl("7e48c.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-172">{"Y tế"}</span>
            <span className="layer-173">{"Medical"}</span>
          </button>
          <button className="support-category-vehicle-rescue-174" type="button" aria-label="Cứu hộ xe" onClick={() => startRequest("vehicle")}>
            <span className="medical-icon-169">
              <img className="artwork-4" src={assetUrl("e0351.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-177">{"Cứu hộ xe"}</span>
            <span className="layer-178">{"Vehicle rescue"}</span>
          </button>
          <button className="support-category-household-179" type="button" aria-label="Gia đình" onClick={() => startRequest("household")}>
            <span className="medical-icon-169">
              <img className="artwork-4" src={assetUrl("fc3dc.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-182">{"Gia đình"}</span>
            <span className="layer-183">{"Household"}</span>
          </button>
          <button className="support-category-urgent-184" type="button" aria-label="Khẩn cấp" onClick={() => startRequest("urgent")}>
            <span className="medical-icon-169">
              <img className="artwork-4" src={assetUrl("b2e6e.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-187">{"Khẩn cấp"}</span>
            <span className="layer-188">{"Urgent"}</span>
          </button>
          <div className="verified-community-reassurance-189">
            <div className="verified-care-190">
              <img className="artwork-4" src={assetUrl("316a2.svg")} alt="" draggable={false} />
            </div>
            <p className="caption-193">{"Tình nguyện viên đã xác thực danh tính"}</p>
          </div>
          <button className="request-support-now-194" type="button" aria-label="Request Support Now" onClick={() => startRequest()}>
            <span className="layer-195">{"Request Support Now"}</span>
            <span className="continue-196">
              <img className="artwork-4" src={assetUrl("89872.svg")} alt="" draggable={false} />
            </span>
          </button>
          <p className="caption-198">{"Nguy hiểm đến tính mạng? Gọi 115"}</p>
        </div>
      </div>
      <DeviceChrome />
    </div>
  );
}
