export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0D0D0F] text-[#E5E5E5] px-6">
      <div className="w-full max-w-sm bg-[#1A1A1F] rounded-3xl shadow-2xl p-10 text-center space-y-6">
        <h1 className="text-3xl font-bold text-[#4F46E5]">
          Something Went Wrong
        </h1>
        <p className="text-gray-400 text-base">
          We couldn’t process your request. It might be a temporary issue or
          invalid input. Please try again later.
        </p>

        <a
          href="/login"
          className="inline-block w-full py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold rounded-xl transition-all"
        >
          Back to Login
        </a>

        {/* <p className="text-xs text-gray-500 pt-4">
          If this keeps happening, contact support.
        </p> */}
      </div>
    </div>
  );
}
