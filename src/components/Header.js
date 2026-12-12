import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import { toggleGptSearchView } from "../utils/gptSlice";
import { LOGO, DEFAULT_USER_AVATAR } from "../utils/constants";

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const { uid, email, displayName, photoURL } = user;
                dispatch(
                    addUser({
                        uid: uid,
                        email: email,
                        displayName: displayName,
                        photoURL: photoURL
                    })
                );
                navigate("/browse");
            } else {
                dispatch(removeUser());
                navigate("/");
            }
        });

        // unsubscribe() method gets called when the component gets unmounted. 
        return () => unsubscribe();
    }, []);

    const handleSignOut = () => {
        signOut(auth)
            .then(() => { })
            .catch((error) => {
                navigate("/error");
            });
    }

    const handleGptSearchClick = () => {
        dispatch(toggleGptSearchView())
    }

    return (
        <div className="w-screen absolute p-4 z-20 bg-gradient-to-b from-black flex justify-between">
            <img
                className="w-40"
                src={LOGO}
                alt="Logo"
            />

            {user && (
                <div className="flex">
                    <button
                        className="p-4 mx-4 bg-purple-800 text-white rounded-md"
                        onClick={handleGptSearchClick}
                    >
                        GPT Search
                    </button>
                    <img
                        className="w-12 h-12 rounded-full object-cover"
                        src={user.photoURL ? user.photoURL : DEFAULT_USER_AVATAR}
                        alt="userIcon"
                    />
                    <button onClick={handleSignOut} className="text-white">(Sign Out)</button>
                </div>
            )}
        </div>
    );
};

export default Header;