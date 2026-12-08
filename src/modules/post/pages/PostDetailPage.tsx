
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
    Heart,
    MessageCircle,
} from "lucide-react";

import { postApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";
import { formatDate } from "../../../utils/date";

import type { PostWithAuthorResponseDTO } from "../types";

import type {
    InteractionResponseDTO
} from "../../interaction/types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";
import StatusBadge from "../../../components/ui/StatusBadge";

export default function PostDetailPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] =
        useState<PostWithAuthorResponseDTO | null>(null);

    const [interactions, setInteractions] =
        useState<InteractionResponseDTO[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        let cancelled = false;

        async function loadPost() {

            try {

                setLoading(true);
                setError("");

                const postId = Number(id);

                if (!Number.isInteger(postId) || postId <= 0) {
                    throw new Error("Invalid post ID.");
                }

                const [postData, interactionData] =
                    await Promise.all([
                        postApi.getWithAuthor(postId),
                        postApi.getInteractions(postId),
                    ]);

                if (!cancelled) {
                    setData(postData);
                    setInteractions(interactionData);
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setData(null);
                    setError(
                        getApiError(err, "Unable to load this post.")
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadPost();

        return () => {
            cancelled = true;
        };

    }, [id]);

    async function handleDelete() {

        if (!data) {
            return;
        }

        const confirmed = window.confirm(
            `Delete post ${data.post.id}? Its associated interactions will also be deleted.`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");

        try {

            await postApi.delete(data.post.id);

            navigate("/posts", {
                state: {
                    message: "Post deleted successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to delete post.")
            );

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading post details..." />;
    }

    if (!data) {
        return (
            <div className="page">

                <ErrorBanner
                    message={error || "Post not found."}
                />

                <Link to="/posts" className="btn btn-secondary">
                    <ArrowLeft size={18} />
                    Back to Posts
                </Link>

            </div>
        );
    }

    const { post, author } = data;

    const likes = interactions.filter(
        interaction => interaction.type === "LIKE"
    ).length;

    const comments = interactions.filter(
        interaction => interaction.type === "COMMENT"
    ).length;

    return (
        <div className="page">

            <div className="page-header">

                <div>

                    <Link to="/posts" className="back-link">
                        <ArrowLeft size={16} />
                        Back to Posts
                    </Link>

                    <h1>Post Details</h1>

                </div>

                <div className="table-actions">

                    <Link
                        to={`/posts/${post.id}/edit`}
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

                        <h2>{author.displayName}</h2>

                        <Link
                            to={`/users/${author.id}`}
                            className="resource-link"
                        >
                            @{author.username}
                        </Link>

                        <p className="page-subtitle">
                            {formatDate(post.createdAt)}
                        </p>

                    </div>

                </div>

                <div className="details-grid">

                    <div className="detail-field">
                        <span>Post ID</span>
                        <strong>{post.id}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Author ID</span>
                        <strong>{author.id}</strong>
                    </div>

                </div>

                <div className="post-body">

                    <h3>Content</h3>

                    <p>{post.content}</p>

                </div>

                {post.mediaUrl && (

                    <div className="post-body">

                        <h3>Media URL</h3>

                        <p>{post.mediaUrl}</p>

                    </div>

                )}

                <div className="post-engagement">

                    <span>
                        <Heart size={20} />
                        {likes} Likes
                    </span>

                    <span>
                        <MessageCircle size={20} />
                        {comments} Comments
                    </span>

                </div>

                <Link
                    to={`/users/${author.id}`}
                    className="btn btn-view"
                >
                    View Author Profile
                </Link>

            </div>

            <div className="card detail-card">

                <h2>Interactions ({interactions.length})</h2>

                {interactions.length === 0 ? (

                    <p className="empty-state">
                        This post has no interactions.
                    </p>

                ) : (

                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>
                            <tr>
                                <th>User</th>
                                <th>Type</th>
                                <th>Comment</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {interactions.map(interaction => (

                                <tr key={interaction.id}>

                                    <td>
                                        <Link
                                            to={`/users/${interaction.userId}`}
                                            className="resource-link"
                                        >
                                            @{interaction.username}
                                        </Link>
                                    </td>

                                    <td>
                                        <StatusBadge
                                            type={interaction.type}
                                        />
                                    </td>

                                    <td>
                                        {interaction.commentText || "—"}
                                    </td>

                                    <td>
                                        {formatDate(interaction.createdAt)}
                                    </td>

                                    <td>
                                        <Link
                                            to={`/interactions/${interaction.id}`}
                                            className="btn btn-view"
                                        >
                                            View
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
