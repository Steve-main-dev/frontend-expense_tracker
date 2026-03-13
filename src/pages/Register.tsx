
import { useState } from "react";
import { KeyRound, UserRound } from "lucide-react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <main className="flex items-center gap-6 bg-[radial-gradient(circle_at_18%_15%,rgba(255,255,255,0.8),transparent_34%),radial-gradient(circle_at_85%_82%,rgba(23,78,58,0.12),transparent_40%),linear-gradient(130deg,#efe9dd_0%,#edf3ec_44%,#d8e8dd_100%)] p-6 md:min-h-screen md:items-center md:gap-10 md:p-10 lg:grid-cols-[1.2fr_minmax(320px,420px)] lg:p-14">
      <section className="max-w-[35rem]" aria-label="App introduction">
        <p className="mb-[18px] text-[0.82rem] font-bold uppercase tracking-[0.14em] text-[#355348]">
          Personal Finance
        </p>
        <h1 className="m-0 max-w-[12ch] text-[clamp(2.1rem,5.8vw,5rem)] leading-none tracking-[-0.04em] text-slate-900 text-balance md:max-w-[14ch]">
          Track your income and expense with confidence.
        </h1>
        <p className="mt-[22px] max-w-[42ch] text-[1.02rem] text-slate-600">
          A simple, focused dashboard that helps you watch spending trends, protect your balance,
          and make smarter money decisions every week.
        </p>
      </section>

      <section
        className="w-full rounded-[18px] border border-[#2f7a5f] bg-linear-to-b from-[#1a573f] to-[#174e3a] p-6 text-[#f6fffa] shadow-[0_30px_80px_rgba(18,42,33,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] md:p-[34px]"
        aria-label="Login form"
      >
        <h2 className="m-0 text-[clamp(1.4rem,1.8vw,1.8rem)]">Welcome back</h2>
        <p className="mt-2 text-[0.96rem] text-[#d7ece1]">Sign in to continue to your expense dashboard.</p>

        <form className="mt-7 grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-[7px]" htmlFor="username">
            <span className="text-[0.88rem] font-semibold text-[#e4f4ec]">Username</span>
            <span className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-[#c6d7ce] bg-[#f5f8f6] px-3 text-[#4f6c5f] transition-[border-color,box-shadow] duration-150 focus-within:border-[#90d6b2] focus-within:shadow-[0_0_0_3px_rgba(144,214,178,0.32)]">
              <UserRound size={18} aria-hidden="true" />
              <input
                className="min-h-[42px] w-full border-0 bg-transparent text-[#13261d] placeholder:text-[#688175] focus:outline-none"
                id="username"
                name="username"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter your username"
                required
              />
            </span>
          </label>

          <label className="grid gap-[7px]" htmlFor="password">
            <span className="text-[0.88rem] font-semibold text-[#e4f4ec]">Password</span>
            <span className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-[#c6d7ce] bg-[#f5f8f6] px-3 text-[#4f6c5f] transition-[border-color,box-shadow] duration-150 focus-within:border-[#90d6b2] focus-within:shadow-[0_0_0_3px_rgba(144,214,178,0.32)]">
              <KeyRound size={18} aria-hidden="true" />
              <input
                className="min-h-[42px] w-full border-0 bg-transparent text-[#13261d] placeholder:text-[#688175] focus:outline-none"
                id="password"
                name="password"
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
              />
            </span>
          </label>

                    <label className="grid gap-[7px]" htmlFor="password">
            <span className="text-[0.88rem] font-semibold text-[#e4f4ec]">Password</span>
            <span className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-[#c6d7ce] bg-[#f5f8f6] px-3 text-[#4f6c5f] transition-[border-color,box-shadow] duration-150 focus-within:border-[#90d6b2] focus-within:shadow-[0_0_0_3px_rgba(144,214,178,0.32)]">
              <KeyRound size={18} aria-hidden="true" />
              <input
                className="min-h-[42px] w-full border-0 bg-transparent text-[#13261d] placeholder:text-[#688175] focus:outline-none"
                id="password"
                name="password"
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
              />
            </span>
          </label>

                    <label className="grid gap-[7px]" htmlFor="password">
            <span className="text-[0.88rem] font-semibold text-[#e4f4ec]">Password</span>
            <span className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-[#c6d7ce] bg-[#f5f8f6] px-3 text-[#4f6c5f] transition-[border-color,box-shadow] duration-150 focus-within:border-[#90d6b2] focus-within:shadow-[0_0_0_3px_rgba(144,214,178,0.32)]">
              <KeyRound size={18} aria-hidden="true" />
              <input
                className="min-h-[42px] w-full border-0 bg-transparent text-[#13261d] placeholder:text-[#688175] focus:outline-none"
                id="password"
                name="password"
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
              />
            </span>
          </label>

          <button
            className="mt-2 min-h-[46px] cursor-pointer rounded-full border-0 bg-[#f4f1e8] px-[18px] text-[0.95rem] font-extrabold uppercase tracking-[0.04em] text-[#13291f] transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-[0_12px_24px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(244,241,232,0.48)]"
            type="submit"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  );
};

export default Login;