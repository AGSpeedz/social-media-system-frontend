
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import {
    Plus,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import { userApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";

import type { UserResponseDTO } from "../types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function UsersPage() {

    const [users, setUsers] = useState<UserResponseDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    const location = useLocation();

    const [success, setSuccess] = useState(
        (location.state as { message?: string } | null)
            ?.message || ""
    );

    useEffect(() => {

        let cancelled = false;

        async function loadUsers() {
            try {

                const data = await userApi.getAll();

                if (!cancelled) {
                    setUsers(data);
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setError(
                        getApiError(err, "Unable to load users.")
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadUsers();

        return () => {
            cancelled = true;
        };

    }, []);

    async function handleDelete(user: UserResponseDTO) {

        const confirmed = window.confirm(
            `Delete ${user.username}? This will also delete their posts and associated interactions.`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");
        setSuccess("");

        try {

            await userApi.delete(user.id);

            setUsers(previous =>
                previous.filter(item => item.id !== user.id)
            );

            setSuccess("User deleted successfully.");

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to delete user.")
            );

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading users..." />;
    }

    return (
        <div className="page">

            <div className="page-header">

                <div>
                    <h1>Users</h1>
                    <p className="page-subtitle">
                        Manage registered users
                    </p>
                </div>

                <Link
                    to="/users/new"
                    className="btn btn-primary"
                >
                    <Plus size={18} />
                    Add User
                </Link>

            </div>

            <ErrorBanner message={error} />

            {success && (
                <div className="success-banner" role="status">
                    {success}
                </div>
            )}

            <div className="card">

                {users.length === 0 ? (

                    <p className="empty-state">
                        No users are available.
                    </p>

                ) : (

                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Display Name</th>
                                <th>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {users.map(user => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>

                                    <td>{user.username}</td>

                                    <td>{user.email}</td>

                                    <td>{user.displayName}</td>

                                    <td>

                                        <div className="table-actions">

                                            <Link
                                                to={`/users/${user.id}`}
                                                className="btn btn-view"
                                                title="View user"
                                            >
                                                <Eye size={16} />
                                                View
                                            </Link>

                                            <Link
                                                to={`/users/${user.id}/edit`}
                                                className="btn btn-edit"
                                                title="Edit user"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger"
                                                disabled={deleting}
                                                onClick={() => void handleDelete(user)}
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}
