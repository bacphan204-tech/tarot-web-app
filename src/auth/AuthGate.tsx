import {
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  FormEvent,
  ReactNode,
} from "react";
import type {
  AuthChangeEvent,
  Session,
} from "@supabase/supabase-js";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Mail,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  isSupabaseConfigured,
  supabase,
} from "../lib/supabase";

type AuthView =
  | "login"
  | "register"
  | "forgot"
  | "check-email"
  | "recovery";

interface AuthGateProps {
  children: ReactNode;
}

interface AuthFormState {
  email: string;
  password: string;
  confirmPassword: string;
}

const initialForm: AuthFormState = {
  email: "",
  password: "",
  confirmPassword: "",
};

function normalizeAuthError(message: string): string {
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Email hoặc mật khẩu chưa đúng.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Email chưa được xác minh. Hãy kiểm tra hộp thư.";
  }

  if (normalized.includes("user already registered")) {
    return "Email này đã được đăng ký.";
  }

  if (normalized.includes("password should be")) {
    return "Mật khẩu chưa đáp ứng yêu cầu bảo mật.";
  }

  if (normalized.includes("rate limit")) {
    return "Bạn thao tác quá nhanh. Hãy chờ một lúc rồi thử lại.";
  }

  return message;
}

function AuthLoading() {
  return (
    <main className="mystic-page flex min-h-screen items-center justify-center px-4 text-[#f8f0dc]">
      <div className="rounded-[1.75rem] border border-[#d9bc72]/15 bg-[#171121]/80 px-8 py-7 text-center shadow-2xl backdrop-blur-xl">
        <LoaderCircle className="mx-auto h-7 w-7 animate-spin text-[#d9bc72]" />
        <p className="mt-4 text-sm text-[#bdb4c7]">
          Đang kiểm tra phiên đăng nhập...
        </p>
      </div>
    </main>
  );
}

function MissingConfiguration() {
  return (
    <main className="mystic-page flex min-h-screen items-center justify-center px-4 py-10 text-[#f8f0dc]">
      <section className="w-full max-w-xl rounded-[2rem] border border-amber-300/15 bg-[#171121]/85 p-7 text-center shadow-2xl backdrop-blur-xl">
        <ShieldCheck className="mx-auto h-10 w-10 text-[#efd58d]" />
        <h1 className="mt-5 text-2xl font-bold text-[#fff8e7]">
          Chưa cấu hình hệ thống tài khoản
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#bdb4c7]">
          Hãy thêm VITE_SUPABASE_URL và
          VITE_SUPABASE_PUBLISHABLE_KEY vào Environment Variables
          của Vercel rồi triển khai lại.
        </p>
      </section>
    </main>
  );
}

export default function AuthGate({
  children,
}: AuthGateProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [view, setView] = useState<AuthView>("login");
  const [form, setForm] =
    useState<AuthFormState>(initialForm);
  const [pendingEmail, setPendingEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] =
    useState<"error" | "success">("error");

  const redirectUrl = useMemo(
    () => `${window.location.origin}/`,
    [],
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoadingSession(false);
      return;
    }

    let mounted = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;

      setSession(data.session);
      setLoadingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (
        event: AuthChangeEvent,
        nextSession: Session | null,
      ) => {
        setSession(nextSession);
        setLoadingSession(false);

        if (event === "PASSWORD_RECOVERY") {
          setView("recovery");
          setMessage("");
        }
      },
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const resetMessage = () => {
    setMessage("");
  };

  const setError = (text: string) => {
    setMessageType("error");
    setMessage(text);
  };

  const setSuccess = (text: string) => {
    setMessageType("success");
    setMessage(text);
  };

  const updateForm = (
    key: keyof AuthFormState,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
    resetMessage();
  };

  const switchView = (nextView: AuthView) => {
    setView(nextView);
    setForm(initialForm);
    setMessage("");
    setShowPassword(false);
  };

  const handleLogin = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password) {
      setError("Hãy nhập đầy đủ email và mật khẩu.");
      return;
    }

    setWorking(true);
    resetMessage();

    const { error } =
      await supabase.auth.signInWithPassword({
        email: form.email.trim(),
        password: form.password,
      });

    if (error) {
      setError(normalizeAuthError(error.message));
    }

    setWorking(false);
  };

  const handleRegister = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const email = form.email.trim();

    if (!email || !form.password || !form.confirmPassword) {
      setError("Hãy nhập đầy đủ thông tin đăng ký.");
      return;
    }

    if (form.password.length < 8) {
      setError("Mật khẩu cần có ít nhất 8 ký tự.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Hai mật khẩu chưa trùng khớp.");
      return;
    }

    setWorking(true);
    resetMessage();

    const { data, error } = await supabase.auth.signUp({
      email,
      password: form.password,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });

    if (error) {
      setError(normalizeAuthError(error.message));
      setWorking(false);
      return;
    }

    if (data.session) {
      setSuccess("Đăng ký thành công.");
    } else {
      setPendingEmail(email);
      setView("check-email");
      setForm(initialForm);
    }

    setWorking(false);
  };

  const handleForgotPassword = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const email = form.email.trim();

    if (!email) {
      setError("Hãy nhập email đã đăng ký.");
      return;
    }

    setWorking(true);
    resetMessage();

    const { error } =
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

    if (error) {
      setError(normalizeAuthError(error.message));
    } else {
      setPendingEmail(email);
      setSuccess(
        "Đã gửi liên kết đặt lại mật khẩu. Hãy kiểm tra email.",
      );
    }

    setWorking(false);
  };

  const handleRecovery = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (form.password.length < 8) {
      setError("Mật khẩu mới cần có ít nhất 8 ký tự.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Hai mật khẩu mới chưa trùng khớp.");
      return;
    }

    setWorking(true);
    resetMessage();

    const { error } = await supabase.auth.updateUser({
      password: form.password,
    });

    if (error) {
      setError(normalizeAuthError(error.message));
    } else {
      setSuccess("Đã cập nhật mật khẩu thành công.");
      setForm(initialForm);
    }

    setWorking(false);
  };

  const handleResendConfirmation = async () => {
    if (!pendingEmail) {
      switchView("register");
      return;
    }

    setWorking(true);
    resetMessage();

    const { error } = await supabase.auth.resend({
      type: "signup",
      email: pendingEmail,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });

    if (error) {
      setError(normalizeAuthError(error.message));
    } else {
      setSuccess("Đã gửi lại email xác minh.");
    }

    setWorking(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!isSupabaseConfigured) {
    return <MissingConfiguration />;
  }

  if (loadingSession) {
    return <AuthLoading />;
  }

  if (session) {
    return (
      <>
        <div className="fixed right-4 top-4 z-[120] flex items-center gap-2 rounded-full border border-white/10 bg-[#120b1c]/90 p-1.5 pl-4 text-[#c9c0d0] shadow-[0_12px_35px_rgba(0,0,0,0.42)] backdrop-blur-xl">
          <span className="hidden max-w-52 truncate text-xs sm:block">
            {session.user.email}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-[#d9bc72]/20 bg-[#d9bc72]/7 px-3 py-2 text-xs font-semibold text-[#efd58d] transition hover:bg-[#d9bc72]/13"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">
              Đăng xuất
            </span>
          </button>
        </div>

        {children}
      </>
    );
  }

  return (
    <main className="mystic-page relative min-h-screen overflow-hidden px-4 py-8 text-[#f8f0dc] sm:px-6">
      <div className="pointer-events-none absolute left-1/2 top-[-300px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[145px]" />
      <div className="pointer-events-none absolute bottom-[-260px] right-[-180px] h-[520px] w-[520px] rounded-full bg-blue-700/10 blur-[145px]" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#d8bd77]/18 bg-[#171121]/82 shadow-2xl backdrop-blur-2xl lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative hidden min-h-[640px] place-items-center overflow-hidden border-r border-white/5 bg-black/15 lg:grid">
            <div className="absolute h-80 w-80 rounded-full bg-purple-500/15 blur-[90px]" />

            <div className="relative h-[390px] w-[230px]">
              <div className="absolute inset-0 rotate-[7deg] rounded-[1.4rem] border border-[#a99af0]/15 bg-[#251535]/60" />

              <div className="tarot-card-back absolute inset-0 -rotate-[4deg] overflow-hidden rounded-[1.4rem]">
                <div className="absolute inset-6 rounded-xl border border-[#d9bc72]/20" />
              </div>
            </div>

            <div className="absolute bottom-10 left-10 right-10 text-center">
              <p className="font-semibold text-[#fff8e7]">
                Tài khoản riêng của mỗi người
              </p>
              <p className="mt-2 text-xs leading-6 text-[#8f8799]">
                Đăng ký bằng email, xác minh hộp thư rồi đăng nhập
                để bắt đầu trải bài.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#d9bc72]">
              <Sparkles className="h-4 w-4" />
              Tarot Insight
            </div>

            {view === "check-email" ? (
              <div className="mt-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/7 text-emerald-200">
                  <Mail className="h-8 w-8" />
                </div>

                <h1 className="mt-6 text-3xl font-bold text-[#f1d88d]">
                  Kiểm tra email
                </h1>

                <p className="mt-4 text-sm leading-7 text-[#bdb4c7]">
                  Liên kết xác minh đã được gửi đến:
                </p>

                <p className="mt-2 break-all font-semibold text-[#fff8e7]">
                  {pendingEmail}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#9e95a8]">
                  Hãy bấm liên kết trong email. Sau khi xác minh,
                  bạn có thể quay lại và đăng nhập.
                </p>

                {message && (
                  <p
                    className={`mt-5 rounded-2xl border p-4 text-sm ${
                      messageType === "success"
                        ? "border-emerald-300/15 bg-emerald-300/5 text-emerald-200"
                        : "border-rose-300/15 bg-rose-300/5 text-rose-200"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleResendConfirmation}
                  disabled={working}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/8 px-6 py-3 text-sm font-semibold text-[#efd58d] transition hover:bg-[#d9bc72]/14 disabled:opacity-50"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Gửi lại email xác minh
                </button>

                <button
                  type="button"
                  onClick={() => switchView("login")}
                  className="mt-3 block w-full text-sm text-[#a99af0] hover:text-[#c9bfff]"
                >
                  Quay lại đăng nhập
                </button>
              </div>
            ) : (
              <>
                <h1 className="mt-6 text-3xl font-bold leading-tight text-[#f1d88d] sm:text-4xl">
                  {view === "login" &&
                    "Chào mừng bạn trở lại"}
                  {view === "register" &&
                    "Tạo tài khoản Tarot"}
                  {view === "forgot" &&
                    "Khôi phục mật khẩu"}
                  {view === "recovery" &&
                    "Đặt mật khẩu mới"}
                </h1>

                <p className="mt-4 text-sm leading-7 text-[#bdb4c7]">
                  {view === "login" &&
                    "Đăng nhập để bước vào không gian trải bài của bạn."}
                  {view === "register" &&
                    "Đăng ký bằng email. Tài khoản chỉ hoạt động sau khi email được xác minh."}
                  {view === "forgot" &&
                    "Nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu."}
                  {view === "recovery" &&
                    "Tạo mật khẩu mới cho tài khoản của bạn."}
                </p>

                {(view === "login" ||
                  view === "register") && (
                  <div className="mt-7 grid grid-cols-2 rounded-full border border-white/8 bg-black/20 p-1">
                    <button
                      type="button"
                      onClick={() => switchView("login")}
                      className={`rounded-full px-4 py-2.5 text-sm transition ${
                        view === "login"
                          ? "bg-[#d9bc72]/12 font-semibold text-[#efd58d]"
                          : "text-[#8f8799] hover:text-[#c9c0d0]"
                      }`}
                    >
                      Đăng nhập
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        switchView("register")
                      }
                      className={`rounded-full px-4 py-2.5 text-sm transition ${
                        view === "register"
                          ? "bg-[#d9bc72]/12 font-semibold text-[#efd58d]"
                          : "text-[#8f8799] hover:text-[#c9c0d0]"
                      }`}
                    >
                      Đăng ký
                    </button>
                  </div>
                )}

                <form
                  className="mt-7"
                  onSubmit={
                    view === "login"
                      ? handleLogin
                      : view === "register"
                        ? handleRegister
                        : view === "forgot"
                          ? handleForgotPassword
                          : handleRecovery
                  }
                >
                  {view !== "recovery" && (
                    <label className="block">
                      <span className="text-sm font-semibold text-[#ded4e5]">
                        Email
                      </span>

                      <div className="relative mt-2">
                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) =>
                            updateForm(
                              "email",
                              event.target.value,
                            )
                          }
                          autoComplete="email"
                          placeholder="tenban@example.com"
                          className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-4 pr-12 text-[#fff8e7] outline-none transition placeholder:text-[#6f6878] focus:border-[#d9bc72]/55 focus:ring-4 focus:ring-[#d9bc72]/5"
                        />

                        <Mail className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#776d82]" />
                      </div>
                    </label>
                  )}

                  {view !== "forgot" && (
                    <label
                      className={`block ${
                        view === "recovery"
                          ? ""
                          : "mt-5"
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#ded4e5]">
                        {view === "recovery"
                          ? "Mật khẩu mới"
                          : "Mật khẩu"}
                      </span>

                      <div className="relative mt-2">
                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          value={form.password}
                          onChange={(event) =>
                            updateForm(
                              "password",
                              event.target.value,
                            )
                          }
                          autoComplete={
                            view === "register"
                              ? "new-password"
                              : "current-password"
                          }
                          placeholder="Tối thiểu 8 ký tự"
                          className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-4 pr-12 text-[#fff8e7] outline-none transition placeholder:text-[#6f6878] focus:border-[#d9bc72]/55 focus:ring-4 focus:ring-[#d9bc72]/5"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(
                              (current) => !current,
                            )
                          }
                          aria-label={
                            showPassword
                              ? "Ẩn mật khẩu"
                              : "Hiện mật khẩu"
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#776d82] transition hover:text-[#efd58d]"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </label>
                  )}

                  {(view === "register" ||
                    view === "recovery") && (
                    <label className="mt-5 block">
                      <span className="text-sm font-semibold text-[#ded4e5]">
                        Nhập lại mật khẩu
                      </span>

                      <div className="relative mt-2">
                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          value={form.confirmPassword}
                          onChange={(event) =>
                            updateForm(
                              "confirmPassword",
                              event.target.value,
                            )
                          }
                          autoComplete="new-password"
                          placeholder="Nhập lại mật khẩu"
                          className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-4 pr-12 text-[#fff8e7] outline-none transition placeholder:text-[#6f6878] focus:border-[#d9bc72]/55 focus:ring-4 focus:ring-[#d9bc72]/5"
                        />

                        <KeyRound className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#776d82]" />
                      </div>
                    </label>
                  )}

                  {view === "login" && (
                    <button
                      type="button"
                      onClick={() =>
                        switchView("forgot")
                      }
                      className="mt-4 text-sm text-[#a99af0] transition hover:text-[#c9bfff]"
                    >
                      Quên mật khẩu?
                    </button>
                  )}

                  {message && (
                    <p
                      className={`mt-5 flex items-start gap-2 rounded-2xl border p-4 text-sm leading-6 ${
                        messageType === "success"
                          ? "border-emerald-300/15 bg-emerald-300/5 text-emerald-200"
                          : "border-rose-300/15 bg-rose-300/5 text-rose-200"
                      }`}
                    >
                      {messageType === "success" ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : (
                        <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={working}
                    className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-[#efd58d]/40 bg-gradient-to-r from-[#e2c979] to-[#b99646] px-6 text-sm font-bold text-[#1a1024] shadow-[0_14px_40px_rgba(0,0,0,0.28)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-65"
                  >
                    {working ? (
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        {view === "register" ? (
                          <UserRound className="h-5 w-5" />
                        ) : (
                          <ArrowRight className="h-5 w-5" />
                        )}

                        {view === "login" &&
                          "Đăng nhập"}
                        {view === "register" &&
                          "Đăng ký và xác minh email"}
                        {view === "forgot" &&
                          "Gửi liên kết khôi phục"}
                        {view === "recovery" &&
                          "Lưu mật khẩu mới"}
                      </>
                    )}
                  </button>
                </form>

                {(view === "forgot" ||
                  view === "recovery") && (
                  <button
                    type="button"
                    onClick={() => switchView("login")}
                    className="mt-5 w-full text-sm text-[#a99af0] transition hover:text-[#c9bfff]"
                  >
                    Quay lại đăng nhập
                  </button>
                )}

                <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-[#746d7e]">
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0" />
                  Mật khẩu được xử lý bởi Supabase Auth. Website
                  không lưu mật khẩu trong mã nguồn.
                </p>
              </>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
