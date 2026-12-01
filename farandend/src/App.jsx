import "./App.css";
import Footer from "./components/Footer";
import Maneger from "./components/Maneger";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
     <div className="min-h-screen flex flex-col w-full bg-white relative">
  {/* Dual Gradient Overlay (Bottom) Background */}
  <div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `
        linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
        radial-gradient(circle 500px at 20% 100%, rgba(139,92,246,0.3), transparent),
        radial-gradient(circle 500px at 100% 80%, rgba(59,130,246,0.3), transparent)
      `,
      backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
    }}
  />
     {/* Your Content/Components */}

      <div className="container me relative z-10  mx-auto  xl:px-60">
        <Navbar />
        <Maneger />
       
      </div> <Footer/>
      
      </div>
    </>
  );
}

export default App;
