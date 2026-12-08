
import { Routes, Route, Link } from "react-router";

import Layout from "../components/ui/Layout";

import DashboardPage from "../modules/dashboard/pages/DashboardPage";

import UsersPage from "../modules/user/pages/UsersPage";
import UserDetailPage from "../modules/user/pages/UserDetailPage";
import UserFormPage from "../modules/user/pages/UserFormPage";

import PostsPage from "../modules/post/pages/PostsPage";
import PostDetailPage from "../modules/post/pages/PostDetailPage";
import PostFormPage from "../modules/post/pages/PostFormPage";

import InteractionsPage from "../modules/interaction/pages/InteractionsPage";
import InteractionDetailPage from "../modules/interaction/pages/InteractionDetailPage";
import InteractionFormPage from "../modules/interaction/pages/InteractionFormPage";

function NotFoundPage() {

    return (
        <div className="page">

            <div className="page-header">
                <h1>Page Not Found</h1>
            </div>

            <div className="card">

                <p>
                    The requested page does not exist.
                </p>

                <div className="related-action">

                    <Link
                        to="/"
                        className="btn btn-primary"
                    >
                        Back to Dashboard
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default function AppRoutes() {

    return (
        <Routes>

            <Route path="/" element={<Layout />}>

                <Route
                    index
                    element={<DashboardPage />}
                />

                {/* Users */}

                <Route
                    path="users"
                    element={<UsersPage />}
                />

                <Route
                    path="users/new"
                    element={<UserFormPage key="create" />}
                />

                <Route
                    path="users/:id"
                    element={<UserDetailPage />}
                />

                <Route
                    path="users/:id/edit"
                    element={<UserFormPage key="edit" />}
                />

                {/* Posts */}

                <Route
                    path="posts"
                    element={<PostsPage />}
                />

                <Route
                    path="posts/new"
                    element={<PostFormPage key="create" />}
                />

                <Route
                    path="posts/:id"
                    element={<PostDetailPage />}
                />

                <Route
                    path="posts/:id/edit"
                    element={<PostFormPage key="edit" />}
                />

                {/* Interactions */}

                <Route
                    path="interactions"
                    element={<InteractionsPage />}
                />

                <Route
                    path="interactions/new"
                    element={
                        <InteractionFormPage key="create" />
                    }
                />

                <Route
                    path="interactions/:id"
                    element={<InteractionDetailPage />}
                />

                <Route
                    path="interactions/:id/edit"
                    element={
                        <InteractionFormPage key="edit" />
                    }
                />

                {/* Page Not Found */}

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Route>

        </Routes>
    );
}
