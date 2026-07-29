import { Component } from "react";
import type {
  ErrorInfo,
  ReactNode,
} from "react";
import {
  Home,
  RefreshCcw,
  TriangleAlert,
} from "lucide-react";

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export default class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  componentDidCatch(
    error: Error,
    info: ErrorInfo,
  ): void {
    console.error(
      "Tarot app encountered an unexpected error:",
      error,
      info,
    );
  }

  private reloadPage = (): void => {
    window.location.reload();
  };

  private returnHome = (): void => {
    window.location.assign(
      `${window.location.origin}${window.location.pathname}`,
    );
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="mystic-page flex min-h-screen items-center justify-center px-4 py-10 text-[#f8f0dc]">
        <section className="w-full max-w-xl rounded-[2rem] border border-rose-300/15 bg-[#171121]/85 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-9">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-300/20 bg-rose-300/7 text-rose-200">
            <TriangleAlert className="h-7 w-7" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#fff8e7]">
            Ứng dụng vừa gặp lỗi
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#bdb4c7]">
            Dữ liệu trải bài chưa được gửi đi đâu. Hãy tải lại trang
            hoặc trở về màn hình chính để bắt đầu lại.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={this.reloadPage}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9bc72]/25 bg-[#d9bc72]/8 px-6 py-3 text-sm font-semibold text-[#efd58d] transition hover:bg-[#d9bc72]/14"
            >
              <RefreshCcw className="h-4 w-4" />
              Tải lại trang
            </button>

            <button
              type="button"
              onClick={this.returnHome}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#c9c0d0] transition hover:bg-white/10"
            >
              <Home className="h-4 w-4" />
              Về trang chủ
            </button>
          </div>
        </section>
      </main>
    );
  }
}
