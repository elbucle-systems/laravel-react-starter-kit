import { Head, Link, useForm } from "@inertiajs/react"
import { LogIn } from "lucide-react"
import { FormEventHandler } from "react"
import { route } from "ziggy-js"

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
    remember: false,
  })

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault()
    post(route("login"))
  }

  return (
    <>
      <Head title="Log in" />
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 dark:text-gray-200">
        <div className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center gap-3">
            <LogIn className="h-6 w-6 text-green-600 dark:text-green-500" />
            <div>
              <h2 className="text-2xl font-semibold">Welcome Back</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enter your credentials to access your account
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                placeholder="you@example.com"
                required
                autoFocus
                className="w-full rounded-md border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-700"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={data.password}
                onChange={(e) => setData("password", e.target.value)}
                required
                className="w-full rounded-md border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-700"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                checked={data.remember}
                onChange={(e) => setData("remember", e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="remember" className="text-sm">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="cursor-pointer rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50 dark:bg-green-800 dark:hover:bg-green-900"
            >
              {processing ? "Logging in..." : "Log in"}
            </button>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <Link
                href={route("register")}
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
