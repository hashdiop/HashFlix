import React from 'react';

const MovieCard = ({ id, title, description, url, rating, imageUrl }) => {
  const handleWatchClick = (e) => {
    e.stopPropagation();
    window.open(url, '_blank');
  };

  // Fonction pour déterminer la couleur du rating
  const getRatingColor = (rating) => {
    if (rating >= 8) return 'bg-gradient-to-r from-green-500 to-emerald-600';
    if (rating >= 6) return 'bg-gradient-to-r from-amber-500 to-orange-600';
    return 'bg-gradient-to-r from-red-500 to-rose-600';
  };

  return (
    <div 
      className="
        group relative 
        bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900
        rounded-xl overflow-hidden
        border border-gray-700
        shadow-2xl shadow-black/50
        transition-all duration-500 ease-out
        hover:scale-105 hover:shadow-blue-500/20
        w-full h-96
        cursor-pointer
      "
      data-id={id}
    >
      {/* Effet de brillance au hover */}
      <div className="
        absolute inset-0 
        bg-gradient-to-r from-transparent via-blue-500/10 to-transparent
        translate-x-[-100%] group-hover:translate-x-[100%]
        transition-transform duration-1000
        z-20
      " />
      
      {/* Image de fond */}
<div className="absolute inset-0 bg-gray-800">
  {imageUrl ? (
    <>
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        onError={(e) => {
          // Si l'image ne se charge pas, on la cache et on montre le placeholder
          e.target.style.display = 'none';
          // On pourrait aussi set un state pour afficher le placeholder, mais ici on a déjà le placeholder en fallback
        }}
      />
      {/* On ajoute un placeholder qui s'affiche seulement si l'image est en erreur */}
      <div 
        className="absolute inset-0 flex items-center justify-center text-6xl text-gray-400 group-hover:scale-110 transition-transform duration-500"
        style={{ display: 'none' }}
        
      >
        🎬
      </div>
    </>
  ) : (
    <div className="absolute inset-0 flex items-center justify-center text-6xl text-gray-400 group-hover:scale-110 transition-transform duration-500">
      🎬
    </div>
  )}
</div>

      {/* Contenu qui apparaît au hover */}
      <div className="
        absolute inset-0 
        opacity-0 group-hover:opacity-100
        transition-all duration-500
        flex flex-col justify-between
        p-6
        z-30
        transform translate-y-4 group-hover:translate-y-0
      ">
        {/* Header avec titre et rating */}
        <div className="space-y-4">
          {/* Badge de rating */}
          <div className="flex justify-end">
            <div className={`
              ${getRatingColor(rating)}
              text-white text-sm font-bold
              px-3 py-1 rounded-full
              shadow-lg
              transform -translate-y-2 group-hover:translate-y-0
              transition-transform duration-300
              flex items-center gap-1
            `}>
              <span>⭐</span>
              {rating.toFixed(1)}
            </div>
          </div>

          {/* Titre */}
          <h3 className="
            text-2xl font-bold text-white
            line-clamp-2
            transform translate-y-4 group-hover:translate-y-0
            transition-transform duration-300 delay-100
          ">
            {title}
          </h3>
        </div>

        {/* Description et bouton */}
        <div className="space-y-6">
          {/* Description */}
          <p className="
            text-gray-300 text-sm leading-relaxed
            line-clamp-3
            transform translate-y-4 group-hover:translate-y-0
            transition-transform duration-300 delay-150
          ">
            {description}
          </p>

          {/* Bouton Regarder */}
          <div className="flex justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-200">
            <button
              onClick={handleWatchClick}
              className="
                bg-gradient-to-r from-blue-600 to-blue-700
                hover:from-blue-500 hover:to-blue-600
                text-white font-semibold
                px-8 py-3 rounded-full
                shadow-2xl shadow-blue-500/30
                transform hover:scale-110
                transition-all duration-300
                flex items-center gap-3
                border border-blue-400/30
                min-w-[140px] justify-center
              "
            >
              <span className="text-lg">▶</span>
              Regarder
            </button>
          </div>
        </div>
      </div>

      {/* Éléments visibles sans hover */}
      <div className="
        absolute bottom-4 left-4 right-4
        group-hover:opacity-0
        transition-opacity duration-300
        z-30
      ">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-bold text-lg truncate pr-2">
            {title}
          </h3>
          <div className={`
            ${getRatingColor(rating)}
            text-white text-xs font-bold
            px-2 py-1 rounded
            shadow-md
            flex items-center gap-1
            flex-shrink-0
          `}>
            <span>⭐</span>
            {rating.toFixed(1)}
          </div>
        </div>
      </div>

      {/* Bordure animée */}
      <div className="
        absolute inset-0 rounded-xl
        border-2 border-transparent
        group-hover:border-blue-500/30
        transition-all duration-500
        pointer-events-none
        z-40
      " />
    </div>
  );
};

export default MovieCard;