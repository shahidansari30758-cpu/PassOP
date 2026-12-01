import logo from "../assets/LOGO.webp";

const Footer = () => {
  return (
    <footer className="w-full mt-auto z-10 bg-gradient-to-b from-[#9CA3AF] to-[#E5E7EB] text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col items-center">
        <a
          className="flex justify-center items-center"
          href="#"
        >
          <span className="text-2xl text-black">{"<"}</span>
          <img className="w-10" src={logo} alt="PassOP logo" />
          <span className="text-2xl text-black">PassOP</span>
          <span className="text-2xl text-black">{"/>"}</span>
        </a>
        <p className="text-center text-black max-w-xl text-sm font-normal leading-relaxed">
          create by shahid ansari
        </p>
      </div>
      <div className="border-t border-[#4B5563]">
        <div className="max-w-7xl text-black mx-auto px-6 py-6 text-center text-sm font-normal">
          <a href="">PassOP</a> ©2026. All rights
          reserved by Shahid.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
