// src/components/auth/AuthLayout/AuthLayout.jsx
function AuthLayout({ panel, children, dark = true }) {
  return (
    <div dir="ltr" className="min-h-screen flex bg-slate-100 p-6">
      <div className="flex w-full rounded-2xl overflow-hidden shadow-lg bg-white">
        {/* left-side*/}
        <div
          className={`hidden lg:flex w-1/2 flex-col p-10 ${
            dark
              ? "bg-gradient-to-br from-slate-900 to-blue-950 text-white"
              : "bg-blue-50 text-slate-900"
          }`}
        >
          {panel}
        </div>

        {/* right side*/}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;