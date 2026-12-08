
import { useEffect, useState } from "react";

import {
    Link,
    useParams,
    useNavigate,
} from "react-router";

import {
    ArrowLeft,
    Pencil,
    Trash2,
    UserRound,
} from "lucide-react";

import { userApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";
import { formatDate } from "../../../utils/date";

import type {
    UserWithPostsResponseDTO
} from "../types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function UserDetailPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] =
        useState<UserWithPostsResponseDTO | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        let cancelled = false;

        async function loadUser() {

            try {

                setLoading(true);
                setError("");

                const userId = Number(id);

                if (!Number.isInteger(userId) || userId <= 0) {
                    throw new Error("Invalid user ID.");
                }

                const response =
                    await userApi.getWithPosts(userId);

                if (!cancelled) {
                    setData(response);
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setData(null);
                    setError(
                        getApiError(err, "Unable to find this user.")
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadUser();

        return () => {
            cancelled = true;
        };

    }, [id]);

    async function handleDelete() {

        if (!data) {
            return;
        }

        const confirmed = window.confirm(
            `Delete ${data.user.username}? Their posts and associated interactions will also be deleted.`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");

        try {

            await userApi.delete(data.user.id);

            navigate("/users", {
                state: {
                    message: "User deleted successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to delete user.")
            );

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading user details..." />;
    }

    if (!data) {
        return (
            <div className="page">
                <ErrorBanner
                    message={error || "User not found."}
                />

                <Link to="/users" className="btn btn-secondary">
                    <ArrowLeft size={18} />
                    Back to Users
                </Link>
            </div>
        );
    }

    const { user, posts } = data;

    return (
        <div className="page">

            <div className="page-header">

                <div>
                    <Link to="/users" className="back-link">
                        <ArrowLeft size={16} />
                        Back to Users
                    </Link>

                    <h1>User Details</h1>
                </div>

                <div className="table-actions">

                    <Link
                        to={`/users/${user.id}/edit`}
                        className="btn btn-edit"
                    >
                        <Pencil size={18} />
                        Edit
                    </Link>

                    <button
                        className="btn btn-danger"
                        disabled={deleting}
                        onClick={() => void handleDelete()}
                    >
                        <Trash2 size={18} />
                        Delete
                    </button>

                </div>

            </div>

            <ErrorBanner message={error} />

            <div className="card detail-card">

                <div className="profile-heading">

                    <div className="profile-avatar">
                        <UserRound size={32} />
                    </div>

                    <div>
                        <h2>{user.displayName}</h2>
                        <p className="page-subtitle">
                            @{user.username}
                        </p>
                    </div>

                </div>

                <div className="details-grid">

                    <div className="detail-field">
                        <span>User ID</span>
                        <strong>{user.id}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Username</span>
                        <strong>{user.username}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Email</span>
                        <strong>{user.email}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Display Name</span>
                        <strong>{user.displayName}</strong>
                    </div>

                </div>

            </div>

            <div className="card detail-card">

                <h2>User Posts ({posts.length})</h2>

                {posts.length === 0 ? (

                    <p className="empty-state">
                        This user has not created any posts.
                    </p>

                ) : (

                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Content</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {posts.map(post => (

                                <tr key={post.id}>

                                    <td>{post.id}</td>
                                    <td>{post.content}</td>
                                    <td>{formatDate(post.createdAt)}</td>

                                    <td>
                                        <Link
                                            to={`/posts/${post.id}`}
                                            className="btn btn-view"
                                        >
                                            View Post
                                        </Link>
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
