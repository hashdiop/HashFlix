import './App.css';
import MovieList from './components/movielist';

function App() {
   return (
    <div className="min-h-screen bg-gray-950">
      {/* Contenu principal */}
      <main>
        <MovieList />
      </main>

      {/* Footer simple */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-12">
        <div className="container mx-auto px-6 py-6 text-center">
          <p className="text-gray-500 text-sm">
            Développé avec React & Tailwind CSS
          </p>
          <div className="flex items-center justify-between"> 
            <div className="text-gray-400 text-sm">
              {new Date().toLocaleDateString('fr-FR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App;
