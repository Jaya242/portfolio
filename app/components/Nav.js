export default function Nav() {
    return (
    <nav className="fixed top-0 w-full flex justify-center gap-8 p-4 
  bg-black/50 backdrop-blur text-white z-50">
        <a href="#about" className="hover:text-purple-300">About</a>
        <a href="#projects" className="hover:text-purple-300">Projects</a>
        <a href="#services" className="hover:text-purple-300">Services</a>
        <a href="#contact" className="hover:text-purple-300">Contact</a>
    </nav>
    );
  }