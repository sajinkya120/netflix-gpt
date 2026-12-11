
import { useState } from "react";
import Header from "./Header";

const Login = () => {
    const [isSignInForm, setSignInForm] = useState(true);

    const toggleSignInForm = () => {
        setSignInForm(!isSignInForm);
    };

    return (
        <div>
            <Header />

            {/* Background Image */}
            <div className="absolute w-full h-full">
                <img
                    className="w-full h-full object-cover"
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/8bb27017-c41b-40e2-b47d-263711819ff2/web/IN-en-20261207-TRIFECTA-perspective_ff5598ee-7dd4-458a-8775-5ac7ea6a1121_large.jpg"
                    alt="Netflix-Bg"
                />
            </div>

            {/* Login Form */}
            <div className="relative z-10 flex justify-center items-center min-h-screen">
                <form className="w-full max-w-md p-12 bg-black bg-opacity-80 text-white rounded-md"
                    onSubmit={(e) => e.preventDefault()}>
                    <h1 className="mx-4 my-2 text-3xl font-bold">
                        {isSignInForm ? "Sign In" : "Sign Up"}
                    </h1>

                    {!isSignInForm && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="p-3 m-4 w-full bg-gray-700 rounded-md"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email Address"
                        className="p-3 m-4 w-full bg-gray-700 rounded-md"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="p-3 m-4 w-full bg-gray-700 rounded-md"
                    />

                    <button className="p-3 m-4 bg-red-700 w-full rounded-md">
                        {isSignInForm ? "Sign In" : "Sign Up"}
                    </button>

                    <p
                        className="py-4 cursor-pointer"
                        onClick={toggleSignInForm}>
                        {isSignInForm
                            ? "New to Netflix? Sign Up Now"
                            : "Already registered? Sign In now."}
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
