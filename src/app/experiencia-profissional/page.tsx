import { portfolioData } from '@/data/portfolio';
import Card from '@/components/Card';

export default function ExperienciaProfissional() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Experiência Profissional
      </h1>

      <div className="space-y-8">
        {portfolioData.experienciaProfissional.map((exp, index) => (
          <Card key={index} className="border-l-4 border-blue-500">
            <div className="flex flex-wrap items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-1">
                  {exp.cargo}
                </h2>
                <p className="text-xl text-blue-600 mb-1">{exp.empresa}</p>
                <p className="text-gray-500">{exp.periodo}</p>
              </div>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                {exp.tipo}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                Responsabilidades:
              </h3>
              <ul className="space-y-2">
                {exp.responsabilidades.map((resp, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-500 mr-2 mt-1">▸</span>
                    <span className="text-gray-700">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-8 bg-blue-50">
        <h2 className="text-xl font-bold text-blue-800 mb-3">
          Habilidades Desenvolvidas
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            "Atendimento ao Cliente",
            "Gestão Administrativa",
            "Faturamento",
            "Organização",
            "Trabalho em Equipe",
            "Comunicação",
            "Resolução de Problemas"
          ].map((skill, index) => (
            <span 
              key={index}
              className="bg-white text-blue-700 px-4 py-2 rounded-lg shadow-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
