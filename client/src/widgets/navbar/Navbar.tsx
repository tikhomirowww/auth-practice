// src/widgets/Navbar.tsx
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "../../features/auth/model/authActions";
import type { AppDispatch } from "../../app/store";

export const Navbar = () => {

    const dispatch: AppDispatch = useDispatch();

    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(signOut());
        navigate("/");
    };

    const { user } = useSelector((state: any) => state.auth);

    return (
        <nav className="flex justify-between p-4 border-b">
            <div className="flex gap-4">
                {!!user && <Link to="/users">Users</Link>}
            </div>

            <div>
                {user ?
                    <><span className="mr-2 border-b-1">{user}</span>
                        <button onClick={handleLogout}>Logout</button></> :
                    <Link to="/auth" className="px-3 py-1 border rounded">
                        Login
                    </Link>
                }
            </div>
        </nav>
    );
};
