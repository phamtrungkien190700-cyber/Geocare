import { DeviceChrome } from "../../components/common/DeviceChrome";
import { StreetCanvas } from "../../features/locations/StreetCanvas";
import { assetUrl } from "../../utils/assetUrl";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useDemo } from "../../contexts/DemoContext";
import { demoComment, demoVolunteer, trustDelta } from "../../mocks/geocare";

const ratingLabels = ["Rất không hài lòng", "Không hài lòng", "Bình thường", "Hài lòng", "Rất hài lòng!"];

export default function ReviewPage() {
  const navigate = useNavigate();
  const { address, announce, category, draft, saveReview } = useDemo();
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState(demoComment);
  const [feedback, setFeedback] = useState([0, 1]);
  const [guarantor, setGuarantor] = useState(false);

  function toggleFeedback(index: number) {
    setFeedback((items) => items.includes(index) ? items.filter((item) => item !== index) : [...items, index]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveReview(stars, comment.trim(), feedback, guarantor);
    navigate("/");
    announce("Đã gửi đánh giá trong phiên mô phỏng.");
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
        <button className="back-to-request-553" type="button" aria-label="Quay lại trang chủ" onClick={() => navigate('/')}>
          <span className="back-554">
            <img className="artwork-4" src={assetUrl("ef46f.svg")} alt="" draggable={false} />
          </span>
        </button>
        <p className="caption-556">{"Hoàn tất hỗ trợ"}</p>
        <p className="caption-557">{`#${draft.ma_yeu_cau}  ·  ${category.ten_loai_ho_tro}`}</p>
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
        <div className="completion-backdrop-782" />
        <form className="completion-and-rating-modal-783" aria-label="Đánh giá hỗ trợ" onSubmit={submit}>
          <div className="sheet-handle-369" />
          <div className="success-halo-785" />
          <div className="support-completed-786" />
          <div className="completed-check-787">
            <img className="artwork-4" src={assetUrl("b39ec.svg")} alt="" draggable={false} />
          </div>
          <p className="caption-789">{"Bạn đã được hỗ trợ!"}</p>
          <p className="caption-790">{"Một lời cảm ơn, thêm ngàn kết nối."}</p>
          <div className="rated-volunteer-791">
            <div className="nguy-n-ho-ng-minh-portrait-792">
              <img className="artwork-266" src={assetUrl("4cd21.png")} alt="" draggable={false} />
            </div>
            <p className="caption-793">
              {demoVolunteer.ho_ten}
            </p>
            <div className="verified-volunteer-794">
              <img className="artwork-4" src={assetUrl("b7207.svg")} alt="" draggable={false} />
            </div>
            <p className="caption-797">{"Đã xác thực  ·  98 điểm uy tín"}</p>
          </div>
          <div className="rating-stars">
            <button className="selected-rating-star-1-799" type="button" aria-label="1 sao" onClick={() => setStars(1)} aria-pressed={stars === 1} style={{ opacity: stars >= 1 ? 1 : 0.32 }}>
              <img className="artwork-4" src={assetUrl("f2897.svg")} alt="" draggable={false} />
            </button>
            <button className="selected-rating-star-2-801" type="button" aria-label="2 sao" onClick={() => setStars(2)} aria-pressed={stars === 2} style={{ opacity: stars >= 2 ? 1 : 0.32 }}>
              <img className="artwork-4" src={assetUrl("f2897.svg")} alt="" draggable={false} />
            </button>
            <button className="selected-rating-star-3-803" type="button" aria-label="3 sao" onClick={() => setStars(3)} aria-pressed={stars === 3} style={{ opacity: stars >= 3 ? 1 : 0.32 }}>
              <img className="artwork-4" src={assetUrl("f2897.svg")} alt="" draggable={false} />
            </button>
            <button className="selected-rating-star-4-805" type="button" aria-label="4 sao" onClick={() => setStars(4)} aria-pressed={stars === 4} style={{ opacity: stars >= 4 ? 1 : 0.32 }}>
              <img className="artwork-4" src={assetUrl("f2897.svg")} alt="" draggable={false} />
            </button>
            <button className="selected-rating-star-5-807" type="button" aria-label="5 sao" onClick={() => setStars(5)} aria-pressed={stars === 5} style={{ opacity: stars >= 5 ? 1 : 0.32 }}>
              <img className="artwork-4" src={assetUrl("f2897.svg")} alt="" draggable={false} />
            </button>
          </div>
          <p className="caption-809">
            {ratingLabels[stars - 1]}
          </p>
          <button className="quick-feedback-t-n-t-m-810" type="button" aria-label="Tận tâm" onClick={() => toggleFeedback(0)} aria-pressed={feedback.includes(0)} data-feedback="0">
            <span className="selected-feedback-811">
              <img className="artwork-4" src={assetUrl("8a175.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-813">{"Tận tâm"}</span>
          </button>
          <button className="quick-feedback-ng-gi-814" type="button" aria-label="Đúng giờ" onClick={() => toggleFeedback(1)} aria-pressed={feedback.includes(1)} data-feedback="1">
            <span className="selected-feedback-811">
              <img className="artwork-4" src={assetUrl("8a175.svg")} alt="" draggable={false} />
            </span>
            <span className="layer-813">{"Đúng giờ"}</span>
          </button>
          <button className="quick-feedback-chuy-n-nghi-p-818" type="button" aria-label="Chuyên nghiệp" onClick={() => toggleFeedback(2)} aria-pressed={feedback.includes(2)} data-feedback="2">
            <span className="layer-819">{"Chuyên nghiệp"}</span>
          </button>
          <div className="comment-box-nhan-xet-820">
            <textarea className="layer-821" aria-label="Nhận xét" maxLength={500} value={comment} onChange={(event) => setComment(event.target.value)} />
            <p className="caption-822">
              {comment.length + '/500'}
            </p>
          </div>
          <div className="trust-score-impact-diem-uy-tin-cong-tru-823">
            <div className="community-trust-824">
              <img className="artwork-4" src={assetUrl("35fff.svg")} alt="" draggable={false} />
            </div>
            <p className="caption-827">{"Uy tín của Minh được cộng thêm"}</p>
            <p className="caption-828">{`${demoVolunteer.diem_uy_tin} → ${demoVolunteer.diem_uy_tin + trustDelta(stars)} điểm sau đánh giá của bạn`}</p>
            <div className="trust-impact-2-829">
              <p className="caption-830">
                {"+" + trustDelta(stars)}
              </p>
            </div>
          </div>
          <label className="trusted-guarantor-opt-in-bao-lanh-tin-cay-831">
            <input className="unchecked-guarantor-option-832" type="checkbox" aria-label="Thêm vào Bảo lãnh tin cậy" checked={guarantor} onChange={(event) => setGuarantor(event.target.checked)} />
            <p className="caption-833">{"Thêm vào Bảo lãnh tin cậy"}</p>
            <p className="caption-834">{"Trusted Guarantor · Giữ kết nối khi cần"}</p>
          </label>
          <button className="submit-rating-835" type="submit">
            <span className="layer-836">{"Gửi đánh giá"}</span>
          </button>
        </form>
      </div>
      <DeviceChrome />
    </div>
  );
}
