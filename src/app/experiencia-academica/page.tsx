import { portfolioData } from '@/data/portfolio';
import Card from '@/components/Card';

export default function ExperienciaAcademica() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Experiência Acadêmica
      </h1>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-blue-600">
          Formação
        </h2>
        <div className="space-y-6">
          {portfolioData.experienciaAcademica.map((exp, index) => (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {exp.curso}
                  </h3>
                  <p className="text-lg text-gray-600 mb-1">
                    {exp.instituicao}
                  </p>
                  <p className="text-gray-500">{exp.periodo}</p>
                </div>
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                  {exp.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 text-purple-600">
          Cursos Complementares
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {portfolioData.cursos.map((curso, index) => (
            <Card key={index} className="hover:scale-105 transition-transform">
              <div className="flex items-start">
                <span className="text-2xl mr-3">📜</span>
                <p className="text-gray-700">{curso}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
