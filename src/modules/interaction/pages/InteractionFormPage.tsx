
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
    Link,
    useParams,
    useNavigate,
} from "react-router";

import { ArrowLeft, Save } from "lucide-react";

import {
    interactionApi,
    userApi,
    postApi,
} from "../../../services/api";

import { getApiError } from "../../../utils/apiError";

import type {
    InteractionRequestDTO,
    InteractionType,
} from "../types";

import type { UserResponseDTO } from "../../user/types";
import type { PostResponseDTO } from "../../post/types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function InteractionFormPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = id !== undefined;

    const [users, setUsers] =
        useState<UserResponseDTO[]>([]);

    const [posts, setPosts] =
        useState<PostResponseDTO[]>([]);

    const [form, setForm] =
        useState<InteractionRequestDTO>({
            userId: 0,
            postId: 0,
            type: "LIKE",
            commentText: "",
        });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        let cancelled = false;

        async function loadForm() {

            try {

                setLoading(true);
                setLoadFailed(false);
                setError("");

                const [userData, postData] =
                    await Promise.all([
                        userApi.getAll(),
                        postApi.getAll(),
                    ]);

                if (!cancelled) {
                    setUsers(userData);
                    setPosts(postData);
                }

                if (id) {

                    const interactionId = Number(id);

                    if (
                        !Number.isInteger(interactionId) ||
                        interactionId <= 0
                    ) {
                        throw new Error(
                            "Invalid interaction ID."
                        );
                    }

                    const interaction =
                        await interactionApi.getById(
                            interactionId
                        );

                    if (!cancelled) {

                        setForm({
                            userId: interaction.userId,
                            postId: interaction.postId,
                            type: interaction.type,
                            commentText:
                                interaction.commentText || "",
                        });
                    }
                }

            } catch (err: unknown) {

                if (!cancelled) {

                    setLoadFailed(true);

                    setError(
                        getApiError(
                            err,
                            "Unable to load form data."
                        )
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadForm();

        return () => {
            cancelled = true;
        };

    }, [id]);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();
        setError("");

        const request: InteractionRequestDTO = {
            userId: form.userId,
            postId: form.postId,
            type: form.type,
            commentText:
                form.type === "COMMENT"
                    ? form.commentText?.trim() || ""
                    : null,
        };

        if (!users.some(user => user.id === request.userId)) {
            setError("Please select a user.");
            return;
        }

        if (!posts.some(post => post.id === request.postId)) {
            setError("Please select a post.");
            return;
        }

        if (
            request.type !== "LIKE" &&
            request.type !== "COMMENT"
        ) {
            setError("Please select a valid interaction type.");
            return;
        }

        if (
            request.type === "COMMENT" &&
            !request.commentText
        ) {
            setError("Comment text is required.");
            return;
        }

        if (
            request.commentText &&
            request.commentText.length > 1000
        ) {
            setError(
                "Comment cannot exceed 1000 characters."
            );
            return;
        }

        setSaving(true);

        try {

            if (isEditing) {
                await interactionApi.update(
                    Number(id),
                    request
                );
            } else {
                await interactionApi.create(request);
            }

            navigate("/interactions", {
                state: {
                    message: isEditing
                        ? "Interaction updated successfully."
                        : "Interaction created successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(
                    err,
                    "Unable to save interaction."
                )
            );

        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <LoadingState message="Loading interaction form..." />
        );
    }

    if (loadFailed) {
        return (
            <div className="page">

                <ErrorBanner message={error} />

                <Link
                    to="/interactions"
                    className="btn btn-secondary"
                >
                    Back to Interactions
                </Link>

            </div>
        );
    }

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

                    <h1>
                        {isEditing
                            ? "Edit Interaction"
                            : "Create Interaction"}
                    </h1>

                    <p className="page-subtitle">
                        {isEditing
                            ? "Update an existing interaction."
                            : "Add a like or comment to a post."}
                    </p>

                </div>

            </div>

            <div className="card form-card">

                <ErrorBanner message={error} />

                {users.length === 0 && (

                    <div className="error-banner">
                        No users are available.

                        <Link
                            to="/users/new"
                            className="resource-link"
                        >
                            Create User
                        </Link>
                    </div>

                )}

                {posts.length === 0 && (

                    <div className="error-banner">
                        No posts are available.

                        <Link
                            to="/posts/new"
                            className="resource-link"
                        >
                            Create Post
                        </Link>
                    </div>

                )}

                <form
                    className="resource-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    {/* User Selection */}

                    <div className="form-group">

                        <label htmlFor="userId">
                            User
                        </label>

                        <select
                            id="userId"
                            value={form.userId}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    userId: Number(event.target.value),
                                }))
                            }
                            required
                        >

                            <option value={0}>
                                Select a user
                            </option>

                            {users.map(user => (

                                <option
                                    key={user.id}
                                    value={user.id}
                                >
                                    {user.displayName} (@{user.username})
                                </option>

                            ))}

                        </select>

                    </div>

                    {/* Post Selection */}

                    <div className="form-group">

                        <label htmlFor="postId">
                            Post
                        </label>

                        <select
                            id="postId"
                            value={form.postId}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    postId: Number(event.target.value),
                                }))
                            }
                            required
                        >

                            <option value={0}>
                                Select a post
                            </option>

                            {posts.map(post => (

                                <option
                                    key={post.id}
                                    value={post.id}
                                >
                                    #{post.id} - {post.content.slice(0, 60)}
                                </option>

                            ))}

                        </select>

                    </div>

                    {/* Interaction Type */}

                    <div className="form-group">

                        <label htmlFor="type">
                            Interaction Type
                        </label>

                        <select
                            id="type"
                            value={form.type}
                            onChange={event => {

                                const type =
                                    event.target.value as InteractionType;

                                setForm(previous => ({
                                    ...previous,
                                    type,
                                    commentText:
                                        type === "LIKE"
                                            ? ""
                                            : previous.commentText,
                                }));
                            }}
                            required
                        >

                            <option value="LIKE">
                                Like
                            </option>

                            <option value="COMMENT">
                                Comment
                            </option>

                        </select>

                    </div>

                    {/* Comment Text */}

                    {form.type === "COMMENT" && (

                        <div className="form-group">

                            <label htmlFor="commentText">
                                Comment Text
                            </label>

                            <textarea
                                id="commentText"
                                value={form.commentText || ""}
                                onChange={event =>
                                    setForm(previous => ({
                                        ...previous,
                                        commentText: event.target.value,
                                    }))
                                }
                                placeholder="Write your comment..."
                                maxLength={1000}
                                rows={5}
                                required
                            />

                            <small className="character-count">
                                {form.commentText?.length || 0}/1000 characters
                            </small>

                        </div>

                    )}

                    <div className="form-actions">

                        <Link
                            to="/interactions"
                            className="btn btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={
                                saving ||
                                users.length === 0 ||
                                posts.length === 0
                            }
                        >

                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Create Interaction"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
