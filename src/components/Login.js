import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import { checkValidData } from "./utils/validate";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "./utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "./utils/userSlice";

const Login = () => {
    const [isSignInForm, setSignInForm] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const name = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const toggleSignInForm = () => {
        setSignInForm(!isSignInForm);
    };

    const handleBtnClick = () => {
        const message = checkValidData(email.current.value, password.current.value);
        setErrorMessage(message);
        if (message) return;

        if (!isSignInForm) {
            createUserWithEmailAndPassword(
                auth,
                email.current.value,
                password.current.value
            ).then((userCredential) => {
                const user = userCredential.user;

                // Update the profile data with logged in user
                updateProfile(user, {
                    displayName: name.current.value,
                    photoURL: "https://avatars.githubusercontent.com/u/39516630?s=400&u=5558ea5f0607fbc73e4541fb4c4fd465d679f6b4&v=4"
                }).then(() => {
                    const { uid, email, displayName, photoURL } = auth.currentUser;
                    dispatch(
                        addUser({
                            uid: uid,
                            email: email,
                            displayName: displayName,
                            photoURL: photoURL
                        })
                    );
                    navigate("/browse");
                }).catch((error) => {
                    setErrorMessage(error.message);
                });
            })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + "-" + errorMessage);
                });
        } else {
            signInWithEmailAndPassword(
                auth,
                email.current.value,
                password.current.value
            ).then((userCredential) => {
                const user = userCredential.user;
                dispatch(addUser({
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    photoURL: user.photoURL
                }));
                navigate("/browse");
            })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorCode + "-" + errorMessage);
                });
        }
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
                            ref={name}
                            type="text"
                            placeholder="Full Name"
                            className="p-3 m-4 w-full bg-gray-700 rounded-md"
                        />
                    )}

                    <input
                        ref={email}
                        type="text"
                        placeholder="Email Address"
                        className="p-3 m-4 w-full bg-gray-700 rounded-md"
                    />

                    <input
                        ref={password}
                        type="password"
                        placeholder="Password"
                        className="p-3 m-4 w-full bg-gray-700 rounded-md"
                    />

                    <p className="mx-4 text-red-700">
                        {errorMessage}
                    </p>

                    <button className="p-3 m-4 bg-red-700 w-full rounded-md"
                        onClick={handleBtnClick}>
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
