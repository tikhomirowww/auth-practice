// src/pages/UsersPage.tsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../app/store";
import { getUsersAction, removeUserAction } from "../../features/users/models/usersSlice";

const UsersPage = () => {
    const dispatch: AppDispatch = useDispatch();
    const { users, loading, error } = useSelector((state: RootState) => state.users);

    useEffect(() => {
        dispatch(getUsersAction());
    }, [dispatch]);

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this user?")) {
            dispatch(removeUserAction(id));
        }
    };

    if (loading) return <p>Loading users...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Users Table</h1>
            <table className="w-full border-collapse border">
                <thead>
                    <tr className="border-b">
                        <th className="border p-2 text-left">ID</th>
                        <th className="border p-2 text-left">First Name</th>
                        <th className="border p-2 text-left">Last Name</th>
                        <th className="border p-2 text-left">Email</th>
                        <th className="border p-2 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="border-b">
                            <td className="border p-2">{user.id}</td>
                            <td className="border p-2">{user.firstName}</td>
                            <td className="border p-2">{user.lastName}</td>
                            <td className="border p-2">{user.email}</td>
                            <td className="border p-2">
                                <button
                                    className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UsersPage;