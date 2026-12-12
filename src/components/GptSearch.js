import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";
import { BG_URL } from "../utils/constants";

const GptSearch = () => {
    return (
        <div className="relative min-h-screen">
            <div className="absolute inset-0 z-0">
                <img
                    className="w-full h-full object-cover"
                    src={BG_URL}
                    alt="Netflix-Bg"
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <div className="relative z-10">
                <GptSearchBar />
                <GptMovieSuggestions />
            </div>
        </div>
    );
};

export default GptSearch;