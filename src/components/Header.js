import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "./utils/firebase";
import { useSelector } from "react-redux";

const Header = () => {
    const navigate = useNavigate();
    const user = useSelector((store) => store.user);

    const handleSignOut = () => {
        signOut(auth).then(() => {
            navigate("/");
        }).catch((error) => {
            navigate("/error");
        });
    }

    return (
        <div className="w-screen absolute p-4 z-20 bg-gradient-to-b from-black flex justify-between">
            <img
                className="w-40"
                src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
                alt="Logo"
            />

            {user && (
                <div className="flex">
                    <img
                        className="w-12 h-12 p-2"
                        src={user?.photoURL}
                        alt="userIcon"
                    />
                    <button onClick={handleSignOut} className="text-white">(Sign Out)</button>
                </div>
            )}
        </div>
    );
};

export default Header;