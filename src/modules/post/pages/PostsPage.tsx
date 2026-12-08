
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import { Plus, Eye, Pencil, Trash2 } from "lucide-react";

import { postApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";
import { formatDate } from "../../../utils/date";

import type { PostResponseDTO } from "../types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function PostsPage() {

    const [posts, setPosts] = useState<PostResponseDTO[]>([]);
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

        async function loadPosts() {

            try {
                const data = await postApi.getAll();

                if (!cancelled) {
                    setPosts(data);
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setError(
                        getApiError(err, "Unable to load posts.")
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadPosts();

        return () => {
            cancelled = true;
        };

    }, []);

    async function handleDelete(post: PostResponseDTO) {

        const confirmed = window.confirm(
            `Delete post ${post.id}? Its associated interactions will also be deleted.`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");
        setSuccess("");

        try {

            await postApi.delete(post.id);

            setPosts(previous =>
                previous.filter(item => item.id !== post.id)
            );

            setSuccess("Post deleted successfully.");

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to delete post.")
            );

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading posts..." />;
    }

    return (
        <div className="page">

            <div className="page-header">

                <div>
                    <h1>Posts</h1>
                    <p className="page-subtitle">
                        Manage published content
                    </p>
                </div>

                <Link
                    to="/posts/new"
                    className="btn btn-primary"
                >
                    <Plus size={18} />
                    Add Post
                </Link>

            </div>

            <ErrorBanner message={error} />

            {success && (
                <div className="success-banner" role="status">
                    {success}
                </div>
            )}

            <div className="card">

                {posts.length === 0 ? (

                    <p className="empty-state">
                        {error
                            ? "Posts could not be displayed."
                            : "No posts are available."}
                    </p>

                ) : (

                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Author</th>
                                <th>Content</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {posts.map(post => (

                                <tr key={post.id}>

                                    <td>{post.id}</td>

                                    <td>
                                        <Link
                                            to={`/users/${post.authorId}`}
                                            className="resource-link"
                                        >
                                            @{post.authorUsername}
                                        </Link>
                                    </td>

                                    <td className="post-content-preview">
                                        {post.content.length > 100
                                            ? post.content.slice(0, 100) + "..."
                                            : post.content}
                                    </td>

                                    <td>
                                        {formatDate(post.createdAt)}
                                    </td>

                                    <td>

                                        <div className="table-actions">

                                            <Link
                                                to={`/posts/${post.id}`}
                                                className="btn btn-view"
                                            >
                                                <Eye size={16} />
                                                View
                                            </Link>

                                            <Link
                                                to={`/posts/${post.id}/edit`}
                                                className="btn btn-edit"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger"
                                                disabled={deleting}
                                                onClick={() =>
                                                    void handleDelete(post)
                                                }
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
