import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
    const movies = useSelector((store) => store.movies);

    return (
        <div className="relative z-20 bg-black -mt-32">

            <MovieList
                title="Now Playing"
                movies={movies.nowPlayingMovies}
            />

            <MovieList
                title="Popular"
                movies={movies.popularMovies}
            />

            <MovieList
                title="Award Winning"
                movies={movies.nowPlayingMovies}
            />
        </div>
    );
};

export default SecondaryContainer;