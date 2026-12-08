
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
    Link,
    useParams,
    useNavigate,
} from "react-router";

import { ArrowLeft, Save } from "lucide-react";

import { postApi, userApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";

import type { PostRequestDTO } from "../types";
import type { UserResponseDTO } from "../../user/types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function PostFormPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = id !== undefined;

    const [users, setUsers] = useState<UserResponseDTO[]>([]);

    const [form, setForm] = useState<PostRequestDTO>({
        authorId: 0,
        content: "",
        mediaUrl: "",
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

                const userData = await userApi.getAll();

                if (!cancelled) {
                    setUsers(userData);
                }

                if (id) {

                    const postId = Number(id);

                    if (!Number.isInteger(postId) || postId <= 0) {
                        throw new Error("Invalid post ID.");
                    }

                    const post = await postApi.getById(postId);

                    if (!cancelled) {
                        setForm({
                            authorId: post.authorId,
                            content: post.content,
                            mediaUrl: post.mediaUrl || "",
                        });
                    }
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setLoadFailed(true);
                    setError(
                        getApiError(err, "Unable to load form data.")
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

        const request: PostRequestDTO = {
            authorId: form.authorId,
            content: form.content.trim(),
            mediaUrl: form.mediaUrl?.trim() || null,
        };

        if (
            !Number.isInteger(request.authorId) ||
            request.authorId <= 0 ||
            !users.some(user => user.id === request.authorId)
        ) {
            setError("Please select an author.");
            return;
        }

        if (!request.content) {
            setError("Post content is required.");
            return;
        }

        if (request.content.length > 2000) {
            setError(
                "Post content cannot exceed 2000 characters."
            );
            return;
        }

        if (
            request.mediaUrl &&
            request.mediaUrl.length > 255
        ) {
            setError(
                "Media URL cannot exceed 255 characters."
            );
            return;
        }

        setSaving(true);

        try {

            if (isEditing) {
                await postApi.update(Number(id), request);
            } else {
                await postApi.create(request);
            }

            navigate("/posts", {
                state: {
                    message: isEditing
                        ? "Post updated successfully."
                        : "Post created successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to save post.")
            );

        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading post form..." />;
    }

    if (loadFailed) {
        return (
            <div className="page">

                <ErrorBanner message={error} />

                <Link to="/posts" className="btn btn-secondary">
                    Back to Posts
                </Link>

            </div>
        );
    }

    return (
        <div className="page">

            <div className="page-header">

                <div>

                    <Link to="/posts" className="back-link">
                        <ArrowLeft size={16} />
                        Back to Posts
                    </Link>

                    <h1>
                        {isEditing ? "Edit Post" : "Create Post"}
                    </h1>

                    <p className="page-subtitle">
                        {isEditing
                            ? "Update the post information."
                            : "Publish new content for a user."}
                    </p>

                </div>

            </div>

            <div className="card form-card">

                <ErrorBanner message={error} />

                {users.length === 0 && (
                    <div className="error-banner">
                        No users are available. Create a user first.
                        <Link to="/users/new">
                            Create User
                        </Link>
                    </div>
                )}

                <form
                    className="resource-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <div className="form-group">

                        <label htmlFor="authorId">
                            Author
                        </label>

                        <select
                            id="authorId"
                            value={form.authorId}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    authorId: Number(event.target.value),
                                }))
                            }
                            required
                        >

                            <option value={0}>
                                Select an author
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

                    <div className="form-group">

                        <label htmlFor="content">
                            Post Content
                        </label>

                        <textarea
                            id="content"
                            value={form.content}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    content: event.target.value,
                                }))
                            }
                            placeholder="Write your post..."
                            maxLength={2000}
                            rows={6}
                            required
                        />

                        <small className="character-count">
                            {form.content.length}/2000 characters
                        </small>

                    </div>

                    <div className="form-group">

                        <label htmlFor="mediaUrl">
                            Media URL (Optional)
                        </label>

                        <input
                            id="mediaUrl"
                            type="text"
                            value={form.mediaUrl || ""}
                            onChange={event =>
                                setForm(previous => ({
                                    ...previous,
                                    mediaUrl: event.target.value,
                                }))
                            }
                            placeholder="https://example.com/image.jpg"
                            maxLength={255}
                        />

                    </div>

                    <div className="form-actions">

                        <Link
                            to="/posts"
                            className="btn btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving || users.length === 0}
                        >
                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Create Post"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
