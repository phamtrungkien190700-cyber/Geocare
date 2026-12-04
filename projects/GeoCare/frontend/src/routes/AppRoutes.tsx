import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useDemo } from "../contexts/DemoContext";
import DispatchPage from "../features/coordination/DispatchPage";
import ReviewPage from "../features/reviews/ReviewPage";
import RequestPage from "../features/support-requests/RequestPage";
import { RequestList } from "../features/support-requests/RequestList";
import { MobileFrame } from "../layouts/MobileFrame";
import HomePage from "../pages/HomePage";

export function AppRoutes() {
  const { message } = useDemo();
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main className="workspace">
      <MobileFrame>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/yeu-cau" element={<RequestPage />} />
          <Route path="/dieu-phoi" element={<DispatchPage />} />
          <Route path="/danh-gia" element={<ReviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <div className="status-message" role="status" aria-live="polite">{message}</div>
      </MobileFrame>
      <div className={pathname === "/" ? "requests-panel" : "requests-panel requests-panel--secondary"}>
        <RequestList />
      </div>
    </main>
  );
}
