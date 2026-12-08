
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import { Plus, Eye, Pencil, Trash2 } from "lucide-react";

import { interactionApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";
import { formatDate } from "../../../utils/date";

import type { InteractionResponseDTO } from "../types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";
import StatusBadge from "../../../components/ui/StatusBadge";

export default function InteractionsPage() {

    const [interactions, setInteractions] =
        useState<InteractionResponseDTO[]>([]);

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

        async function loadInteractions() {

            try {

                const data = await interactionApi.getAll();

                if (!cancelled) {
                    setInteractions(data);
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setError(
                        getApiError(
                            err,
                            "Unable to load interactions."
                        )
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadInteractions();

        return () => {
            cancelled = true;
        };

    }, []);

    async function handleDelete(
        interaction: InteractionResponseDTO
    ) {

        const confirmed = window.confirm(
            `Delete interaction ${interaction.id}?`
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setError("");
        setSuccess("");

        try {

            await interactionApi.delete(interaction.id);

            setInteractions(previous =>
                previous.filter(
                    item => item.id !== interaction.id
                )
            );

            setSuccess("Interaction deleted successfully.");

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
            <LoadingState message="Loading interactions..." />
        );
    }

    return (
        <div className="page">

            <div className="page-header">

                <div>
                    <h1>Interactions</h1>

                    <p className="page-subtitle">
                        Manage likes and comments
                    </p>
                </div>

                <Link
                    to="/interactions/new"
                    className="btn btn-primary"
                >
                    <Plus size={18} />
                    Add Interaction
                </Link>

            </div>

            <ErrorBanner message={error} />

            {success && (
                <div className="success-banner" role="status">
                    {success}
                </div>
            )}

            <div className="card">

                {interactions.length === 0 ? (

                    <p className="empty-state">
                        {error
                            ? "Interactions could not be displayed."
                            : "No interactions are available."}
                    </p>

                ) : (

                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>User</th>
                                <th>Post</th>
                                <th>Type</th>
                                <th>Comment</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                            </thead>

                            <tbody>

                            {interactions.map(interaction => (

                                <tr key={interaction.id}>

                                    <td>{interaction.id}</td>

                                    <td>
                                        <Link
                                            to={`/users/${interaction.userId}`}
                                            className="resource-link"
                                        >
                                            @{interaction.username}
                                        </Link>
                                    </td>

                                    <td>
                                        <Link
                                            to={`/posts/${interaction.postId}`}
                                            className="resource-link"
                                        >
                                            Post #{interaction.postId}
                                        </Link>
                                    </td>

                                    <td>
                                        <StatusBadge
                                            type={interaction.type}
                                        />
                                    </td>

                                    <td className="post-content-preview">
                                        {interaction.commentText || "—"}
                                    </td>

                                    <td>
                                        {formatDate(
                                            interaction.createdAt
                                        )}
                                    </td>

                                    <td>

                                        <div className="table-actions">

                                            <Link
                                                to={`/interactions/${interaction.id}`}
                                                className="btn btn-view"
                                            >
                                                <Eye size={16} />
                                                View
                                            </Link>

                                            <Link
                                                to={`/interactions/${interaction.id}/edit`}
                                                className="btn btn-edit"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger"
                                                disabled={deleting}
                                                onClick={() =>
                                                    void handleDelete(interaction)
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
