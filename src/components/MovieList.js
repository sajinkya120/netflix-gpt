
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
    if (!movies?.length) return null;

    return (
        <div className="px-6 md:px-12 mb-8">

            <h1 className="text-white text-xl md:text-2xl font-bold py-4">
                {title}
            </h1>

            <div className="flex overflow-x-auto overflow-y-hidden scrollbar-hide">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        posterPath={movie.poster_path}
                    />
                ))}
            </div>

        </div>
    );
};

export default MovieList;