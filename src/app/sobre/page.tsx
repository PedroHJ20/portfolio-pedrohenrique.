import Card from '@/components/Card';

export default function Sobre() {
  const tecnologias = [
    {
      categoria: "Frontend",
      items: ["React", "Next.js", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"]
    },
    {
      categoria: "Backend",
      items: ["Node.js", "Python", "Java"]
    },
    {
      categoria: "Ferramentas",
      items: ["Git", "GitHub", "VS Code", "Codespaces"]
    },
    {
      categoria: "Outros",
      items: ["Pacote Office", "LGPD", "Atendimento ao Cliente"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        Sobre Mim e Este Projeto
      </h1>

      <Card className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-blue-600">
          Sobre o Projeto
        </h2>
        <p className="text-gray-700 mb-4">
          Este portfólio foi desenvolvido como um projeto acadêmico para demonstrar 
          minhas habilidades em desenvolvimento web e integração com APIs.
        </p>
        <p className="text-gray-700">
          O objetivo é apresentar minha trajetória profissional e acadêmica de forma 
          moderna e interativa, utilizando as melhores práticas de desenvolvimento.
        </p>
      </Card>

      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Tecnologias Utilizadas
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {tecnologias.map((grupo, index) => (
          <Card key={index}>
            <h3 className="text-xl font-bold mb-4 text-purple-600">
              {grupo.categoria}
            </h3>
            <ul className="space-y-2">
              {grupo.items.map((item, idx) => (
                <li key={idx} className="flex items-center">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <h2 className="text-2xl font-bold mb-4 text-green-600">
          Recursos Especiais
        </h2>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="text-2xl mr-3">🎨</span>
            <div>
              <strong>Design Responsivo:</strong> Totalmente adaptável a diferentes tamanhos de tela
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-2xl mr-3">⚡</span>
            <div>
              <strong>Performance:</strong> Otimizado com Next.js e Turbopack
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-2xl mr-3">🔌</span>
            <div>
              <strong>Integração API:</strong> Conexão em tempo real com GitHub API
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-2xl mr-3">♿</span>
            <div>
              <strong>Acessibilidade:</strong> Seguindo as melhores práticas de inclusão
            </div>
          </li>
        </ul>
      </Card>
    </div>
  );
}
