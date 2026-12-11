
const VideoTitle = ({ title, overview }) => {
    return (
        <div className="relative z-10 flex items-center h-full px-12">
            <div className="w-full max-w-xl text-white">
                <h1 className="text-5xl font-bold">
                    {title}
                </h1>
                <p className="py-6 text-lg">
                    {overview}
                </p>
                <div>
                    <button className="bg-white text-black p-3 px-8 text-lg rounded-lg hover:bg-opacity-80">
                        ▶ Play
                    </button>

                    <button className="bg-gray-500 bg-opacity-70 text-white p-3 px-8 mx-2 text-lg rounded-lg">
                        More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoTitle;