async function getGitHubRepos() {
  try {
    const response = await fetch('https://api.github.com/users/PedroHJ20/repos?sort=updated&per_page=6', {
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) return [];
    
    const repos = await response.json();
    return repos;
  } catch (error) {
    console.error('Erro ao buscar repositórios:', error);
    return [];
  }
}

export default async function Projetos() {
  const repos = await getGitHubRepos();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-800">
        Meus Projetos
      </h1>
      <p className="text-center text-gray-600 mb-12">
        Projetos desenvolvidos e disponíveis no GitHub
      </p>

      {repos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            Carregando projetos...
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo: any) => (
            <div 
              key={repo.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                {repo.name}
              </h2>
              
              <p className="text-gray-600 mb-4 h-20 overflow-hidden">
                {repo.description || 'Sem descrição disponível'}
              </p>

              <div className="flex items-center justify-between mb-4">
                {repo.language && (
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {repo.language}
                  </span>
                )}
                <span className="text-gray-500 text-sm flex items-center">
                  ⭐ {repo.stargazers_count}
                </span>
              </div>

              <a 
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition"
              >
                Ver no GitHub
              </a>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <a 
          href="https://github.com/PedroHJ20?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition text-lg font-semibold"
        >
          Ver Todos os Repositórios →
        </a>
      </div>
    </div>
  );
}
