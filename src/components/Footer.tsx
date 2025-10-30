export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-4">
          © 2024 Pedro Henrique Jerônimo Da Silva. Todos os direitos reservados.
        </p>
        <div className="flex justify-center space-x-6">
          <a 
            href="https://github.com/PedroHJ20" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/pedro-henrique-03b8aa309" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
          <a 
            href="mailto:pedrohenriquej20@gmail.com"
            className="hover:text-blue-400 transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
