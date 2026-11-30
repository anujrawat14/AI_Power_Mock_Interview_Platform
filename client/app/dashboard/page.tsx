"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import axiosInstance from "@/lib/axios";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface Interview {
    id: string;
    date: string;
    score: number;
    duration: number;
    topic: string;
}

interface Stat {
    label: string;
    value: string | number;
    sub: string;
    icon: string;
    accent?: boolean;
}


interface ResumeAnalysis {
    summary: string;
    strengths: string[];
    recommendedDomains: { label: string; reason: string; confidence: number }[];
    experienceLevel: "Junior" | "Mid" | "Senior";
    skillsDetected: string[];
}

const INTERVIEW_DOMAINS = [
    {
        label: "JavaScript/Node.js",
        icon: "🟨",
        desc: "ES6+, async, Node runtime",
    },
    { label: "React", icon: "⚛️", desc: "Hooks, state, lifecycle" },
    { label: "Python", icon: "🐍", desc: "OOP, data structures, stdlib" },
    { label: "Data Science", icon: "📊", desc: "ML, pandas, statistics" },
    { label: "DevOps", icon: "⚙️", desc: "CI/CD, Docker, Kubernetes" },
    { label: "System Design", icon: "🏗️", desc: "Scalability, architecture" },
    { label: "Database Design", icon: "🗄️", desc: "SQL, NoSQL, indexing" },
    { label: "General", icon: "🎯", desc: "Behavioural & fundamentals" },
];

const Page = () => {

    const router = useRouter();
    const { isLoggedIn, isLoading: authLoading, user } = useAuth();

    const [interviews, setInterview] = useState<Interview[]>([]);

    const [dataLoading, setDataLoading] = useState(true);

    const [ShowDomainSelector, setShowDomainSelector] = useState(false);

    const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);

    const [filterDomain, setFilterDomain] = useState<string>("All");

    const [activeTab, setActiveTab] = useState<"history" | "resume">("history");

    useEffect(() => {
        if (!authLoading && !isLoggedIn) {
            router.push("/login");
        }
    }, [isLoggedIn, authLoading, router]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        if (isLoggedIn) fetchInterviews();
    }, [isLoggedIn]);

    const fetchInterviews = async () => {
        try {
            setDataLoading(true);
            const { data } = await axiosInstance.get("/api/interviews");
            setInterview(data.interviews || []);
        } catch (error) {
            console.error("Failed to fetch interviews:", error);
        } finally {
            setDataLoading(false);
        }
    };

    const handleSelectDomain = (domain: string) => {
        router.push(`/interview?domain=${encodeURIComponent(domain)}`);
    };
    if (authLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-sm text-muted-foreground">Loading…</p>
                </div>
            </div>
        );
    }
    if (!isLoggedIn) return null;

    const avgScore = interviews.length
        ? Math.round(
            interviews.reduce((s, i) => s + i.score, 0) / interviews.length,
        )
        : null;

    const totalMinutes = interviews.reduce((s, i) => s + i.duration, 0);

    const bestScore = interviews.length
        ? Math.max(...interviews.map((i) => i.score))
        : null;

    const recentScores = [...interviews].slice(-6).map((i) => i.score);

    const uniqueDomains = [
        "All",
        ...Array.from(new Set(interviews.map((i) => i.topic))),
    ];

    const filtered =
        filterDomain === "All"
            ? interviews
            : interviews.filter((i) => i.topic === filterDomain);

    const stats: Stat[] = [
        {
            label: "Total Sessions",
            value: interviews.length.toString(),
            sub: `${interviews.length} sessions`,
            icon: "📋",
        },
        {
            label: "Average Score",
            value: avgScore !== null ? `${avgScore}%` : "—",
            sub:
                avgScore !== null
                    ? avgScore >= 80
                        ? "Excellent 🔥"
                        : avgScore >= 60
                            ? "Good 👍"
                            : "Keep going 💪"
                    : "No data yet",
            icon: "📊",
            accent: true,
        },
        {
            label: "Best Score",
            value: bestScore !== null ? `${bestScore}%` : "—",
            sub: bestScore !== null ? "Personal best" : "No data yet",
            icon: "🏆",
        },
        {
            label: "Practice Time",
            value:
                totalMinutes >= 60
                    ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                    : `${totalMinutes}m`,
            sub: "Total invested",
            icon: "⏱",
        },
    ];

    return (

        <div className="min-h-screen bg-background">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">

                {/* ── Header ── */}

                <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">
                            👋  welcome back{user?.userName ? `, ${user.userName.split(" ")[0]}` : ""}
                        </p>
                        <h1 className="text-3xl md:text-4xl font-black text-foreground">
                            Your Dashboard
                        </h1>
                    </div>

                    <Button
                        size="lg"
                        onClick={() => setShowDomainSelector(true)}
                        className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white rounded-full px-6 font-semibold shadow-md hover:shadow-lg transition-all self-start sm:self-auto"
                    >
                        ⚡ New Interview
                    </Button>
                </section>

                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, i) => (
                        <Card
                            key={i}
                            className={`p-5 border ${stat.accent
                                ? "border-primary/30 bg-primary/[0.03]"
                                : "border-border/50"
                                } hover:border-primary/40 transition-colors`}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <p className="text-xs text-muted-foreground font-medium">
                                    {stat.label}
                                </p>
                                <span className="text-lg">{stat.icon}</span>
                            </div>

                            <p
                                className={`text-2xl font-black mb-0.5 ${stat.accent
                                    ? "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                                    : "text-foreground"
                                    }`}
                            >
                                {stat.value}
                            </p>

                            <p className="text-xs text-muted-foreground">
                                {stat.sub}
                            </p>
                        </Card>
                    ))}
                </section>
                {
                    recentScores.length >= 2 && (
                        <Card className="p-5 border border-border/50">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-foreground mb-0.5">
                                        Score Trend
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Last {recentScores.length} sessions
                                    </p>
                                </div>
                                <div className="flex items-end gap-3">
                                    <MiniSparkLine scores={recentScores} />
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground">Latest</p>
                                        <p className="text-sm font-bold text-primary">
                                            {recentScores[recentScores.length - 1]}%
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )}
                <section>
                    <div className="flex items-center gap-1 mb-6 border-b border-border/50">
                        {
                            (["history", "resume"] as const).map((tab) => (
                                <button key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-all ${activeTab === tab
                                        ? "border-primary text-primary"
                                        : "border-transparent text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    {tab === "history"
                                        ? "📋 Interview History"
                                        : "📄 Resume Analysis"}
                                </button>
                            ))
                        }
                    </div>
                    {
                        activeTab === "history" && (
                            <div>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                                    <p className="text-sm text-muted-foreground">
                                        Your Recent practice sessions
                                    </p>
                                    {uniqueDomains.length > 1 && (
                                        <div className="flex flex-wrap gap-2">
                                            {uniqueDomains.map((d) => (
                                                <button key={d}
                                                    onClick={() => setFilterDomain(d)}
                                                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${filterDomain === d
                                                        ? "bg-primary text-primary-foreground border-primary"
                                                        : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                                                        }`}
                                                >
                                                    {d}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {
                                    dataLoading ? (
                                        <div>

                                        </div>
                                    ) : (
                                        <div>

                                        </div>
                                    )
                                }
                            </div>
                        )}
                </section>


            </div>
        </div>
    )
};

// function ScoreBadge({ score }: { score: number }) {
//     const color =
//         score >= 80
//             ? "bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400"
//             : score >= 60
//                 ? "bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400"
//                 : "bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400";
//     return (
//         <span
//             className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-bold ${color}`}
//         >
//             {score >= 80 ? "🟢" : score >= 60 ? "🔵" : "🟠"} {score}%
//         </span>
//     );
// }
function MiniSparkLine({ scores }: { scores: number[] }) {
    if (scores.length < 2) return null;
    const max = Math.max(...scores, 100);
    const min = Math.min(...scores, 0);
    const range = max - min || 1;
    const w = 80,
        h = 28;
    const pts = scores
        .map(
            (s, i) =>
                `${(i / (scores.length - 1)) * w},${h - ((s - min) / range) * h}`,
        )
        .join(" ");
    return (
        <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="overflow-visible"
        >
            <polyline
                points={pts}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {scores.map((s, i) => {
                const x = (i / (scores.length - 1)) * w;
                const y = h - ((s - min) / range) * h;
                return (
                    <circle key={i} cx={x} cy={y} r="2.5" className="fill-primary" />
                );
            })}
        </svg>
    );
}
export default Page;