
import { useEffect, useState } from "react";

import {
    Users,
    FileText,
    Heart,
    Activity,
} from "lucide-react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import {
    userApi,
    postApi,
    interactionApi,
} from "../../../services/api";

import LoadingState from "../../../components/ui/LoadingState";
import ErrorBanner from "../../../components/ui/ErrorBanner";

interface DashboardStats {
    totalUsers: number;
    totalPosts: number;
    totalInteractions: number;
    totalLikes: number;
    totalComments: number;
    averageInteractions: number;
}

export default function DashboardPage() {

    const [stats, setStats] =
        useState<DashboardStats | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        let cancelled = false;

        async function loadDashboard() {

            try {

                const [users, posts, interactions] =
                    await Promise.all([
                        userApi.getAll(),
                        postApi.getAll(),
                        interactionApi.getAll(),
                    ]);

                const likes = interactions.filter(
                    interaction => interaction.type === "LIKE"
                ).length;

                const comments = interactions.filter(
                    interaction => interaction.type === "COMMENT"
                ).length;

                if (!cancelled) {
                    setStats({
                        totalUsers: users.length,
                        totalPosts: posts.length,
                        totalInteractions: interactions.length,
                        totalLikes: likes,
                        totalComments: comments,

                        averageInteractions:
                            posts.length > 0
                                ? interactions.length / posts.length
                                : 0,
                    });
                }

            } catch (err: unknown) {

                console.error(err);

                if (!cancelled) {
                    setError(
                        "Unable to load dashboard statistics. Please check the backend connection and refresh the page."
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadDashboard();

        return () => {
            cancelled = true;
        };

    }, []);

    if (loading) {
        return (
            <LoadingState message="Loading dashboard statistics..." />
        );
    }

    if (error || !stats) {
        return (
            <ErrorBanner
                message={error || "Dashboard data is unavailable."}
            />
        );
    }

    const chartData = [
        {
            name: "Likes",
            count: stats.totalLikes,
        },
        {
            name: "Comments",
            count: stats.totalComments,
        },
    ];

    return (
        <div className="page">

            <div className="page-header">

                <div>
                    <h1>Dashboard</h1>

                    <p className="page-subtitle">
                        Overview of your Social Media System
                    </p>
                </div>

            </div>

            <div className="stats-grid">

                <div className="stat-card">

                    <div className="stat-header">
                        <span>Total Users</span>
                        <Users className="stat-icon users-icon" />
                    </div>

                    <h2>{stats.totalUsers}</h2>
                    <p>Registered users</p>

                </div>

                <div className="stat-card">

                    <div className="stat-header">
                        <span>Total Posts</span>
                        <FileText className="stat-icon posts-icon" />
                    </div>

                    <h2>{stats.totalPosts}</h2>
                    <p>Published content</p>

                </div>

                <div className="stat-card">

                    <div className="stat-header">
                        <span>Total Interactions</span>
                        <Heart className="stat-icon interactions-icon" />
                    </div>

                    <h2>{stats.totalInteractions}</h2>
                    <p>Likes and comments</p>

                </div>

                <div className="stat-card">

                    <div className="stat-header">
                        <span>Interactions per Post</span>
                        <Activity className="stat-icon average-icon" />
                    </div>

                    <h2>
                        {stats.averageInteractions.toFixed(1)}
                    </h2>

                    <p>Average engagement</p>

                </div>

            </div>

            <div className="card dashboard-chart">

                <h2>Interaction Breakdown</h2>

                <p className="page-subtitle">
                    Number of likes and comments across all posts
                </p>

                {stats.totalInteractions === 0 ? (

                    <p className="empty-state">
                        No interactions are available.
                    </p>

                ) : (

                    <div className="chart-container">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart data={chartData}>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis dataKey="name" />

                                <YAxis allowDecimals={false} />

                                <Tooltip />

                                <Bar
                                    dataKey="count"
                                    name="Interactions"
                                    fill="#4f46e5"
                                    radius={[8, 8, 0, 0]}
                                    maxBarSize={100}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                )}

                <div className="interaction-summary">

                    <div>
                        <span>Total Likes</span>
                        <strong>{stats.totalLikes}</strong>
                    </div>

                    <div>
                        <span>Total Comments</span>
                        <strong>{stats.totalComments}</strong>
                    </div>

                </div>

            </div>

        </div>
    );
}
