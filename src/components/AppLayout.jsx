import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

function AppLayout() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <div key={location.pathname} className="route-stage">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;
