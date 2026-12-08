
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
    Link,
    useParams,
    useNavigate,
} from "react-router";

import { ArrowLeft, Save } from "lucide-react";

import { userApi } from "../../../services/api";
import { getApiError } from "../../../utils/apiError";

import type { UserRequestDTO } from "../types";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

export default function UserFormPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = id !== undefined;

    const [form, setForm] = useState<UserRequestDTO>({
        username: "",
        email: "",
        displayName: "",
    });

    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!id) {
            return;
        }

        let cancelled = false;

        async function loadUser() {

            try {

                setLoading(true);
                setLoadFailed(false);
                setError("");

                const userId = Number(id);

                if (!Number.isInteger(userId) || userId <= 0) {
                    throw new Error("Invalid user ID.");
                }

                const user = await userApi.getById(userId);

                if (!cancelled) {
                    setForm({
                        username: user.username,
                        email: user.email,
                        displayName: user.displayName,
                    });
                }

            } catch (err: unknown) {

                if (!cancelled) {
                    setLoadFailed(true);
                    setError(
                        getApiError(err, "Unable to load user.")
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

    function handleChange(
        field: keyof UserRequestDTO,
        value: string
    ) {

        setForm(previous => ({
            ...previous,
            [field]: value,
        }));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();
        setError("");

        const request: UserRequestDTO = {
            username: form.username.trim(),
            email: form.email.trim(),
            displayName: form.displayName.trim(),
        };

        if (!request.username) {
            setError("Username is required.");
            return;
        }

        if (
            request.username.length < 3 ||
            request.username.length > 40
        ) {
            setError(
                "Username must contain between 3 and 40 characters."
            );
            return;
        }

        if (!request.email) {
            setError("Email is required.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(request.email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!request.displayName) {
            setError("Display name is required.");
            return;
        }

        setSaving(true);

        try {

            if (isEditing) {
                await userApi.update(Number(id), request);
            } else {
                await userApi.create(request);
            }

            navigate("/users", {
                state: {
                    message: isEditing
                        ? "User updated successfully."
                        : "User created successfully.",
                },
            });

        } catch (err: unknown) {

            setError(
                getApiError(err, "Unable to save user.")
            );

        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <LoadingState message="Loading user..." />;
    }

    if (loadFailed) {
        return (
            <div className="page">
                <ErrorBanner message={error} />

                <Link to="/users" className="btn btn-secondary">
                    Back to Users
                </Link>
            </div>
        );
    }

    return (
        <div className="page">

            <div className="page-header">

                <div>

                    <Link to="/users" className="back-link">
                        <ArrowLeft size={16} />
                        Back to Users
                    </Link>

                    <h1>
                        {isEditing ? "Edit User" : "Create User"}
                    </h1>

                    <p className="page-subtitle">
                        {isEditing
                            ? "Update the user's information."
                            : "Enter the information for a new user."}
                    </p>

                </div>

            </div>

            <div className="card form-card">

                <ErrorBanner message={error} />

                <form
                    className="resource-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <div className="form-group">

                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            value={form.username}
                            onChange={event =>
                                handleChange("username", event.target.value)
                            }
                            placeholder="Enter username"
                            maxLength={40}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="email">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={event =>
                                handleChange("email", event.target.value)
                            }
                            placeholder="Enter email address"
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="displayName">
                            Display Name
                        </label>

                        <input
                            id="displayName"
                            type="text"
                            value={form.displayName}
                            onChange={event =>
                                handleChange("displayName", event.target.value)
                            }
                            placeholder="Enter display name"
                            required
                        />

                    </div>

                    <div className="form-actions">

                        <Link
                            to="/users"
                            className="btn btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Create User"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
