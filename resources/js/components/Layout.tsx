import { User } from "@/types";
import { Head, Link, router } from "@inertiajs/react";
import {
    BookOpenIcon,
    LogOut,
    MoonIcon,
    SunIcon,
    UserCircle,
} from "lucide-react";
import { route } from "ziggy-js";
import { cn } from "@/lib/utils";
import useTheme from "./useTheme";

type LayoutProps = {
    user: User;
    children: React.ReactNode;
    title?: string;
};

export default function Layout({
    user,
    children,
    title = "EdClip",
}: LayoutProps) {
    const { theme, toggleTheme } = useTheme();

    const handleLogout = () => {
        router.post(route("logout"));
    };

    return (
        <div className="dark:bg-gray-900 dark:text-gray-300">
            <div className="container mx-auto flex min-h-screen flex-col">
                <Head>
                    <title>{title}</title>
                </Head>
                <header className="border-b border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between px-4 py-3 md:px-6">
                        <nav className="flex items-center gap-6 md:gap-8">
                            <div className="flex items-center gap-2 text-lg font-bold text-green-600 dark:text-green-500">
                                <BookOpenIcon className="h-5 w-5" />
                                <span>EdClip</span>
                            </div>
                            <Link
                                className={cn(
                                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-200 dark:hover:bg-gray-700",
                                    route().current("welcome") &&
                                        "bg-gray-200 dark:bg-gray-700",
                                )}
                                href={route("welcome")}
                            >
                                Home
                            </Link>
                        </nav>
                        <div className="flex items-center gap-2">
                            {user && (
                                <div className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    <UserCircle className="h-4 w-4" />
                                    <span className="hidden sm:inline">
                                        {user.name}
                                    </span>
                                </div>
                            )}
                            <button
                                className="rounded-md p-2 hover:bg-gray-200 dark:hover:bg-gray-700"
                                onClick={toggleTheme}
                                aria-label="Toggle theme"
                            >
                                {theme === "dark" ? (
                                    <SunIcon className="h-5 w-5" />
                                ) : (
                                    <MoonIcon className="h-5 w-5" />
                                )}
                            </button>
                            <button
                                className="flex items-center gap-1.5 rounded-md p-2 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700"
                                onClick={handleLogout}
                                aria-label="Logout"
                            >
                                <LogOut className="h-4 w-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    </div>
                </header>
                <main className="px-4 pt-8 pb-4">{children}</main>
            </div>
        </div>
    );
}
