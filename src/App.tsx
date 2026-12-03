// import Footer from "./components/Footer";
import SideBar from "./components/SideBar";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router";
import Dashboard from "./pages/Dashboard";
import MyJourney from "./pages/MyJourney";
import PlanJourney from "./pages/PlanJourney";
import TravelState from "./pages/TravelState";
import Footer from "./components/Footer";
import PageNotFound from "./pages/PageNotFound";

function App() {
  return (
    <div className="min-h-screen">
      <SideBar />
      <div className="min-h-screen md:pl-64">
        <Navbar />

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/my-journey" element={<MyJourney />} />
            <Route path="/plan-journey" element={<PlanJourney />} />
            <Route path="/travel-state" element={<TravelState />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
