import { redirect } from "next/navigation";
import { login, signup } from "./actions";
import { createClient } from "@/utils/supabase/server";

export default async function AuthPage(props: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (data?.user) {
    redirect("/dashboard");
  }

  const { mode } = await props.searchParams;
  const formMode = mode === "signup" ? "signup" : "login";

  return (
    <div className="flex min-h-screen items-center justify-center sm:bg-[#0D0D0F]">
      <div className="w-full max-w-sm p-10 bg-[#1A1A1F] md:rounded-3xl shadow-2xl space-y-8 ">
        <h1 className="text-3xl font-bold text-center text-[#E5E5E5]">
          {formMode === "login" ? "Welcome Back" : "Create Account"}
        </h1>

        <form
          className="space-y-6"
          action={formMode === "login" ? login : signup}
        >
          <div className="flex flex-col">
            <label htmlFor="email" className="text-gray-400 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder="you@example.com"
              className="px-4 py-3 rounded-xl bg-[#0D0D0F] text-[#E5E5E5] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] transition"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="text-gray-400 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              required
              placeholder="••••••••"
              className="px-4 py-3 rounded-xl bg-[#0D0D0F] text-[#E5E5E5] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold rounded-xl transition-all"
          >
            {formMode === "login" ? "Log In" : "Sign Up"}
          </button>
        </form>

        <div className="text-center text-gray-400 text-sm">
          {formMode === "login" ? (
            <>
              Don’t have an account?{" "}
              <a
                href="?mode=signup"
                className="text-[#4F46E5] hover:underline font-semibold"
              >
                Sign Up
              </a>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <a
                href="?mode=login"
                className="text-[#4F46E5] hover:underline font-semibold"
              >
                Log In
              </a>
            </>
          )}
        </div>
        <div className="text-center text-xs text-gray-500 pt-2">
          Verify email after signup.
        </div>
      </div>
    </div>
  );
}
