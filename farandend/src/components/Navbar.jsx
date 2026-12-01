import logo from "../assets/LOGO.webp";
import githubIcon from "../assets/GitHub.webp";

const Navbar = () => {
  return (
    <div className="flex fixed top-0 w-full z-40 left-1 justify-center items-center ">
      <header className="flex items-center justify-between px-6 py-0 md:py-2 my-2 shadow max-w-5xl rounded-full mx-auto w-full bg-gray-500">
        <a
          className="flex justify-center items-center"
          href=""
        >
          <span className="text-2xl">{"<"}</span>
          <img className="w-10" src={logo} alt="PassOP logo" />
          <span className="text-2xl">PassOP</span>
          <span className="text-2xl">{"/>"}</span>
        </a>
        <nav
          id="menu"
          className="max-md:absolute max-md:top-0 max-md:left-0 max-md:overflow-hidden items-center justify-center max-md:h-full max-md:w-0 transition-[width] bg-white/50 backdrop-blur flex-col md:flex-row flex gap-8 text-gray-900 text-sm font-normal"
        ></nav>
        <div className="flex items-center space-x-4">
          <a href="https://github.com/shahidansari30758-cpu" target="_blank">
            <img className="w-14" src={githubIcon} alt="GitHub" />
          </a>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
