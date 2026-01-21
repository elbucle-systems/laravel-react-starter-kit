import { Head, Link, useForm } from "@inertiajs/react"
import { UserPlus } from "lucide-react"
import { FormEventHandler } from "react"
import { route } from "ziggy-js"

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  })

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault()
    post(route("register"))
  }

  return (
    <>
      <Head title="Register" />
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 dark:text-gray-200">
        <div className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-8 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-6 flex items-center gap-3">
            <UserPlus className="h-6 w-6 text-green-600 dark:text-green-500" />
            <div>
              <h2 className="text-2xl font-semibold">Create Account</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sign up to get started with EdClip
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
                placeholder="John Doe"
                required
                autoFocus
                className="w-full rounded-md border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-700"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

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

            <div>
              <label
                htmlFor="password_confirmation"
                className="mb-1 block text-sm font-medium"
              >
                Confirm Password
              </label>
              <input
                id="password_confirmation"
                type="password"
                value={data.password_confirmation}
                onChange={(e) =>
                  setData("password_confirmation", e.target.value)
                }
                required
                className="w-full rounded-md border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-gray-700"
              />
            </div>

            <button
              type="submit"
              disabled={processing}
              className="cursor-pointer rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50 dark:bg-green-800 dark:hover:bg-green-900"
            >
              {processing ? "Creating account..." : "Create account"}
            </button>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <Link
                href={route("login")}
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
