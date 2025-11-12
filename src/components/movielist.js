import React, { useState, useEffect, useRef } from 'react';
import MovieCard from './moviecard';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filters, setFilters] = useState({
    title: '',
    minRating: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Référence pour le formulaire
  const formRef = useRef(null);

  // Formulaire d'ajout
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    url: '',
    rating: '',
    imageUrl: ''
  });

  // Charger les films depuis le JSON
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        // Remplacez le chemin par le chemin réel de votre fichier JSON
        const response = await fetch('/data/movies.json');
        
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des films');
        }
        
        const data = await response.json();
        setMovies(data.movies);
        setFilteredMovies(data.movies);
      } catch (err) {
        setError(err.message);
        console.error('Erreur de chargement:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Faire défiler vers le formulaire quand il s'ouvre
  useEffect(() => {
    if (showAddForm && formRef.current) {
      // Petit délai pour s'assurer que le DOM est mis à jour
      setTimeout(() => {
        formRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  }, [showAddForm]);

  // Fonction pour ouvrir le formulaire et défiler
  const handleOpenForm = () => {
    setShowAddForm(true);
  };

  // Fonction pour fermer le formulaire
  const handleCloseForm = () => {
    setShowAddForm(false);
    setNewMovie({
      title: '',
      description: '',
      url: '',
      rating: '',
      imageUrl: ''
    });
  };

  // Fonction pour basculer l'état du formulaire
  const toggleForm = () => {
    if (showAddForm) {
      handleCloseForm();
    } else {
      handleOpenForm();
    }
  };

  // Appliquer les filtres
  const applyFilters = () => {
    let filtered = movies;

    if (filters.title) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(filters.title.toLowerCase())
      );
    }

    if (filters.minRating) {
      filtered = filtered.filter(movie =>
        movie.rating >= parseFloat(filters.minRating)
      );
    }

    setFilteredMovies(filtered);
  };

  // Réinitialiser les filtres
  const resetFilters = () => {
    setFilters({ title: '', minRating: '' });
    setFilteredMovies(movies);
  };

  // Gérer les changements dans les filtres
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Gérer les changements dans le formulaire d'ajout
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMovie(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Ajouter un nouveau film
  const handleAddMovie = (e) => {
    e.preventDefault();
    
    const movieToAdd = {
      ...newMovie,
      id: Math.max(...movies.map(m => m.id)) + 1,
      rating: parseFloat(newMovie.rating)
    };

    const updatedMovies = [...movies, movieToAdd];
    setMovies(updatedMovies);
    setFilteredMovies(updatedMovies);
    setNewMovie({
      title: '',
      description: '',
      url: '',
      rating: '',
      imageUrl: ''
    });
    setShowAddForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-xl">Chargement des films...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-white text-2xl font-bold mb-2">Erreur de chargement</h2>
          <p className="text-gray-400">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 pb-8">
      {/* Navbar fixe avec filtres */}
      <div className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-700 shadow-2xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Titre */}
            <h1 className="text-2xl font-bold text-white">
              🎬 Ma Collection de Films
            </h1>

            {/* Filtres */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              {/* Filtre par titre */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  name="title"
                  value={filters.title}
                  onChange={handleFilterChange}
                  placeholder="Rechercher par titre..."
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                />
              </div>

              {/* Filtre par rating */}
              <div className="relative w-full sm:w-32">
                <input
                  type="number"
                  name="minRating"
                  value={filters.minRating}
                  onChange={handleFilterChange}
                  placeholder="Rating min"
                  min="0"
                  max="10"
                  step="0.1"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                />
              </div>

              {/* Boutons d'action */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={applyFilters}
                  className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20"
                >
                  Appliquer
                </button>
                <button
                  onClick={resetFilters}
                  className="flex-1 sm:flex-none bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Bouton Ajouter/Replier un film */}
            <button
              onClick={toggleForm}
              className={`w-full lg:w-auto text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center ${
                showAddForm 
                  ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-lg shadow-red-500/20' 
                  : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 shadow-lg shadow-green-500/20'
              }`}
            >
              <span>{showAddForm ? '−' : '+'}</span>
              {showAddForm ? 'Replier le formulaire' : 'Ajouter un film'}
            </button>
          </div>
        </div>
      </div>

      {/* Formulaire d'ajout intégré avec ref */}
      {showAddForm && (
        <div ref={formRef} className="container mx-auto px-6 py-8">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
            {/* En-tête du formulaire */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                🎬 Ajouter un nouveau film
              </h2>
              <button
                onClick={handleCloseForm}
                className="text-gray-400 hover:text-white transition-colors duration-300 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-700"
              >
                
              </button>
            </div>

            {/* Corps du formulaire */}
            <form onSubmit={handleAddMovie} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Colonne gauche */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Titre *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={newMovie.title}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="Titre du film"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      URL de visionnage *
                    </label>
                    <input
                      type="url"
                      name="url"
                      value={newMovie.url}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="https://example.com/movie"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Rating (0-10) *
                    </label>
                    <input
                      type="number"
                      name="rating"
                      value={newMovie.rating}
                      onChange={handleInputChange}
                      required
                      min="0"
                      max="10"
                      step="0.1"
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="8.5"
                    />
                  </div>
                </div>

                {/* Colonne droite */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={newMovie.description}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                      placeholder="Description du film"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      URL de l'image
                    </label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={newMovie.imageUrl}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="flex gap-3 pt-6 mt-6 border-t border-gray-700">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/20"
                >
                  Ajouter le film
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Liste des films */}
      <div className="container mx-auto px-6 pt-8">
        {/* Compteur de résultats */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-400">
            {filteredMovies.length} film{filteredMovies.length > 1 ? 's' : ''} trouvé{filteredMovies.length > 1 ? 's' : ''}
          </p>
          
          {/* Bouton pour afficher/masquer le formulaire (mobile) */}
          <button
            onClick={toggleForm}
            className={`lg:hidden text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
              showAddForm 
                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-lg shadow-red-500/20' 
                : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 shadow-lg shadow-green-500/20'
            }`}
          >
            <span>{showAddForm ? '−' : '+'}</span>
            {showAddForm ? 'Replier' : 'Ajouter'}
          </button>
        </div>

        {/* Grille des films */}
        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map(movie => (
              <MovieCard
                key={movie.id}
                {...movie}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-bold text-white mb-2">
              Aucun film trouvé
            </h3>
            <p className="text-gray-400">
              Essayez de modifier vos filtres ou d'ajouter un nouveau film.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieList;