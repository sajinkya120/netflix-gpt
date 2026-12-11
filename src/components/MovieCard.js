
import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath }) => {
    if (!posterPath) return null;

    return (
        <div className="min-w-[150px] md:min-w-[180px] pr-2 cursor-pointer group">
            <img
                className="w-full rounded-md transition-transform duration-300 ease-in-out group-hover:scale-110"
                src={IMG_CDN_URL + posterPath}
                alt="Movie"
            />
        </div>
    );
};

export default MovieCard;