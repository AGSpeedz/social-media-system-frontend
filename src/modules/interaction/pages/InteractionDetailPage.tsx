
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
    Heart,
    MessageCircle,
} from "lucide-react";

import {
    interactionApi,
    userApi,
    postApi,
} from "../../../services/api";

import { getApiError } from "../../../utils/apiError";
import { formatDate } from "../../../utils/date";

import type { InteractionResponseDTO } from "../types";
import type { UserResponseDTO } from "../../user/types";
import type { PostResponseDTO } from "../../post/types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";
import StatusBadge from "../../../components/ui/StatusBadge";

interface InteractionDetails {
    interaction: InteractionResponseDTO;
    user: UserResponseDTO;
    post: PostResponseDTO;
}

export default function InteractionDetailPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] =
        useState<InteractionDetails | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        let cancelled = false;

        async function loadInteraction() {

            try {

                setLoading(true);
                setError("");

                const interactionId = Number(id);

                if (
                    !Number.isInteger(interactionId) ||
                    interactionId <= 0
                ) {
                    throw new Error("Invalid interaction ID.");
                }

                const interaction =
                    await interactionApi.getById(interactionId);

                const [user, post] = await Promise.all([
                    userApi.getById(interaction.userId),
                    postApi.getById(interaction.postId),
                ]);

                if (!cancelled) {
                    setData({
                        interaction,
                        user,
                        post,
                    });
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setData(null);

                    setError(
                        getApiError(
                            err,
                            "Unable to load this interaction."
                        )
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadInteraction();

        return () => {
            cancelled = true;
        };

    }, [id]);

    async function handleDelete() {

        if (!data) {
            return;
        }

        const confirmed = window.confirm(
            `Delete interaction ${data.interaction.id}?`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");

        try {

            await interactionApi.delete(data.interaction.id);

            navigate("/interactions", {
                state: {
                    message: "Interaction deleted successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(
                    err,
                    "Unable to delete interaction."
                )
            );

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return (
            <LoadingState message="Loading interaction details..." />
        );
    }

    if (!data) {
        return (
            <div className="page">

                <ErrorBanner
                    message={error || "Interaction not found."}
                />

                <Link
                    to="/interactions"
                    className="btn btn-secondary"
                >
                    <ArrowLeft size={18} />
                    Back to Interactions
                </Link>

            </div>
        );
    }

    const { interaction, user, post } = data;

    return (
        <div className="page">

            <div className="page-header">

                <div>

                    <Link
                        to="/interactions"
                        className="back-link"
                    >
                        <ArrowLeft size={16} />
                        Back to Interactions
                    </Link>

                    <h1>Interaction Details</h1>

                </div>

                <div className="table-actions">

                    <Link
                        to={`/interactions/${interaction.id}/edit`}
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

                        {interaction.type === "LIKE"
                            ? <Heart size={32} />
                            : <MessageCircle size={32} />}

                    </div>

                    <div>

                        <h2>Interaction #{interaction.id}</h2>

                        <StatusBadge type={interaction.type} />

                    </div>

                </div>

                <div className="details-grid">

                    <div className="detail-field">
                        <span>Interaction ID</span>
                        <strong>{interaction.id}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Type</span>
                        <strong>{interaction.type}</strong>
                    </div>

                    <div className="detail-field">
                        <span>User</span>

                        <Link
                            to={`/users/${user.id}`}
                            className="resource-link"
                        >
                            @{user.username}
                        </Link>
                    </div>

                    <div className="detail-field">
                        <span>Post</span>

                        <Link
                            to={`/posts/${post.id}`}
                            className="resource-link"
                        >
                            Post #{post.id}
                        </Link>
                    </div>

                    <div className="detail-field">
                        <span>Created At</span>

                        <strong>
                            {formatDate(interaction.createdAt)}
                        </strong>
                    </div>

                </div>

                {interaction.type === "COMMENT" && (

                    <div className="post-body">

                        <h3>Comment</h3>
                        <p>{interaction.commentText}</p>

                    </div>

                )}

            </div>

            <div className="card detail-card">

                <h2>Associated User</h2>

                <div className="details-grid">

                    <div className="detail-field">
                        <span>Display Name</span>
                        <strong>{user.displayName}</strong>
                    </div>

                    <div className="detail-field">
                        <span>Username</span>
                        <strong>@{user.username}</strong>
                    </div>

                </div>

                <div className="related-action">

                    <Link
                        to={`/users/${user.id}`}
                        className="btn btn-view"
                    >
                        View User Profile
                    </Link>

                </div>

            </div>

            <div className="card detail-card">

                <h2>Associated Post</h2>

                <div className="post-body">
                    <p>{post.content}</p>
                </div>

                <div className="related-action">

                    <Link
                        to={`/posts/${post.id}`}
                        className="btn btn-view"
                    >
                        View Post
                    </Link>

                </div>

            </div>

        </div>
    );
}
