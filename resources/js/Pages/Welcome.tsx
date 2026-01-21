import Layout from "@/components/Layout";
import type { User } from "@/types";
import { Sparkles } from "lucide-react";

export default function Welcome({ user }: { user: User }) {
    return (
        <Layout user={user} title="Welcome to EdClip">
            <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-green-600 dark:text-green-500" />
                <div>
                    <h1 className="text-2xl font-semibold">
                        Welcome to EdClip
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Your platform for educational clips.
                    </p>
                </div>
            </div>
        </Layout>
    );
}
