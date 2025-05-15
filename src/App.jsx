import MainContent from "./Components/MainContent/MainContent";
import Navbar from "./Components/Navbar/Navbar";

export default function App() {
  return (
    <div className="container mx-auto px-4 h-screen flex flex-col">
      <Navbar />
      <MainContent />
    </div>
  );
}
