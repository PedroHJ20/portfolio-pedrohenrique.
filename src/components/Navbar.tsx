import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold hover:text-blue-200 transition">
            PH
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-200 transition">
              Home
            </Link>
            <Link href="/sobre" className="hover:text-blue-200 transition">
              Sobre
            </Link>
            <Link href="/experiencia-academica" className="hover:text-blue-200 transition">
              Experiência Acadêmica
            </Link>
            <Link href="/experiencia-profissional" className="hover:text-blue-200 transition">
              Experiência Profissional
            </Link>
            <Link href="/projetos" className="hover:text-blue-200 transition">
              Projetos
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
