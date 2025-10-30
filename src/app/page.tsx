import { portfolioData } from '@/data/portfolio';
import Card from '@/components/Card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12 shadow-2xl">
          <h1 className="text-5xl font-bold mb-4">
            {portfolioData.nome}
          </h1>
          <p className="text-2xl mb-2">@{portfolioData.username}</p>
          <p className="text-xl opacity-90">{portfolioData.cargo}</p>
          <p className="mt-6 text-lg max-w-2xl mx-auto">
            {portfolioData.bio}
          </p>
        </div>
      </section>

      {/* Tecnologias */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Tecnologias que Domino
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {portfolioData.tecnologias.map((tech, index) => (
            <span 
              key={index}
              className="bg-blue-100 text-blue-800 px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-200 transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Links Rápidos */}
      <section className="grid md:grid-cols-3 gap-6">
        <Link href="/experiencia-academica">
          <Card className="cursor-pointer hover:scale-105 transition-transform">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              📚 Experiência Acadêmica
            </h3>
            <p className="text-gray-600">
              Formação e cursos complementares
            </p>
          </Card>
        </Link>

        <Link href="/experiencia-profissional">
          <Card className="cursor-pointer hover:scale-105 transition-transform">
            <h3 className="text-xl font-bold text-purple-600 mb-2">
              💼 Experiência Profissional
            </h3>
            <p className="text-gray-600">
              Histórico profissional e responsabilidades
            </p>
          </Card>
        </Link>

        <Link href="/projetos">
          <Card className="cursor-pointer hover:scale-105 transition-transform">
            <h3 className="text-xl font-bold text-green-600 mb-2">
              🚀 Projetos
            </h3>
            <p className="text-gray-600">
              Repositórios e projetos desenvolvidos
            </p>
          </Card>
        </Link>
      </section>
    </div>
  );
}
