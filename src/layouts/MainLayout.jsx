import Navbar from "../components/Navbar";
import CategoryBar from "../components/CategoryBar";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#eaeded]">
      <Navbar />
      <CategoryBar />
      {children}
    </div>
  );
};

export default MainLayout;
