"use client";

import type { CSSProperties } from "react";
import { useEffect } from "react";
import "../dashboard-figma.css";

type SkelProps = {
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: CSSProperties;
  circle?: boolean;
};

function Skel({ width, height, className = "", style, circle }: SkelProps) {
  return (
    <span
      className={`lp-dash-figma-skel-block${className ? ` ${className}` : ""}`}
      style={{
        width,
        height,
        borderRadius: circle ? "50%" : undefined,
        ...style,
      }}
    />
  );
}

export function DashboardFigmaSkeleton() {
  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  return (
    <div
      className="lp-dash-figma-page lp-dash-figma-skel"
      aria-hidden="true"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <div className="lp-dash-figma-main flex w-full flex-col gap-8 lg:gap-10">
        <header className="lp-dash-htb-welcome">
          <Skel width={88} height={12} style={{ borderRadius: 2 }} />
          <Skel width="min(280px, 70vw)" height={34} style={{ marginTop: 10, borderRadius: 4 }} />
          <Skel width="min(360px, 80vw)" height={16} style={{ marginTop: 12, borderRadius: 3 }} />
        </header>

        <section className="lp-dash-htb-recommended" aria-hidden>
          <div className="lp-dash-htb-recommended-header">
            <Skel width={200} height={26} style={{ borderRadius: 6 }} />
            <div className="lp-dash-htb-rec-scroll-group">
              <Skel width={36} height={36} style={{ borderRadius: 8 }} />
              <Skel width={36} height={36} style={{ borderRadius: 8 }} />
            </div>
          </div>
          <div className="lp-dash-htb-recommended-track">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`lp-dash-htb-rec-card lp-dash-htb-rec-card--${(i - 1) % 6} flex flex-col`}
                style={{ pointerEvents: "none" }}
              >
                <div className="lp-dash-htb-rec-card-head">
                  <Skel width={72} height={14} style={{ borderRadius: 4 }} />
                  <Skel width={40} height={40} style={{ borderRadius: 10 }} />
                </div>
                <Skel width="100%" height={18} style={{ marginTop: 12, borderRadius: 4 }} />
                <Skel width="85%" height={18} style={{ marginTop: 8, borderRadius: 4 }} />
                <Skel width={48} height={14} style={{ marginTop: "auto", borderRadius: 4 }} />
              </div>
            ))}
          </div>
        </section>

        <section className="lp-dash-htb-products" aria-hidden>
          <Skel width={120} height={26} style={{ marginBottom: 16, borderRadius: 6 }} />
          <div className="lp-dash-htb-products-grid">
            <div
              className="lp-dash-htb-product lp-dash-htb-product--academy lp-dash-htb-product--promo-academy"
              style={{ pointerEvents: "none" }}
            >
              <div className="lp-dash-htb-product-promo-body">
                <Skel width={140} height={14} />
                <Skel width="90%" height={28} style={{ marginTop: 12, borderRadius: 6 }} />
                <Skel width="100%" height={16} style={{ marginTop: 12 }} />
                <Skel width="95%" height={16} style={{ marginTop: 8 }} />
                <Skel width={100} height={36} style={{ marginTop: 20, borderRadius: 8 }} />
              </div>
            </div>
            <div
              className="lp-dash-htb-product lp-dash-htb-product--labs lp-dash-htb-product--promo-labs"
              style={{ pointerEvents: "none" }}
            >
              <div className="lp-dash-htb-product-promo-body">
                <Skel width={120} height={14} />
                <Skel width="85%" height={28} style={{ marginTop: 12, borderRadius: 6 }} />
                <Skel width="100%" height={16} style={{ marginTop: 12 }} />
                <Skel width="88%" height={16} style={{ marginTop: 8 }} />
                <Skel width={96} height={36} style={{ marginTop: 20, borderRadius: 8 }} />
              </div>
            </div>
            <div
              className="lp-dash-htb-product-side lp-dash-htb-product-side--leaderboard lp-dash-htb-product--leaderboard"
              style={{ pointerEvents: "none", minHeight: 220 }}
            >
              <div className="lp-dash-htb-product-leaderboard-body">
                <Skel width={130} height={14} />
                <Skel width={160} height={26} style={{ marginTop: 10, borderRadius: 6 }} />
                <Skel width="100%" height={14} style={{ marginTop: 12 }} />
                <Skel width={90} height={32} style={{ marginTop: 16, borderRadius: 8 }} />
              </div>
            </div>
            <div
              className="lp-dash-htb-product lp-dash-htb-product--contests lp-dash-htb-product--promo-contests"
              style={{ pointerEvents: "none" }}
            >
              <div className="lp-dash-htb-product-promo-body">
                <Skel width={150} height={14} />
                <Skel width="70%" height={28} style={{ marginTop: 12, borderRadius: 6 }} />
                <Skel width="100%" height={16} style={{ marginTop: 12 }} />
                <Skel width="92%" height={16} style={{ marginTop: 8 }} />
                <Skel width={104} height={36} style={{ marginTop: 20, borderRadius: 8 }} />
              </div>
            </div>
          </div>
        </section>

        <div className="lp-dash-progress-drill-wrap min-w-0 max-w-full overflow-hidden">
          <div className="grid min-w-0 gap-5 min-[1000px]:grid-cols-[1.6fr_1fr]">
            <section
              className="lp-dash-progress-panel lp-dash-progress-panel--skel flex w-full max-w-full min-w-0 flex-col gap-5 overflow-hidden rounded-sm border border-[#1e2939] p-4 sm:gap-6 sm:p-6"
              aria-hidden
            >
              <header className="flex flex-wrap items-center justify-between gap-3">
                <Skel width={128} height={22} style={{ borderRadius: 6 }} />
                <Skel width={108} height={32} style={{ borderRadius: 8 }} />
              </header>

              <div className="flex w-full min-w-0 flex-col gap-5 min-[1000px]:flex-row min-[1000px]:items-stretch">
                <Skel
                  width={200}
                  height={200}
                  circle
                  className="lp-dash-figma-skel-ring mx-auto max-w-[200px]"
                />
                <div className="lp-dash-progress-diff-grid flex w-full min-w-0 flex-col gap-3 lg:flex-row">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="lp-dash-progress-skel-tile flex min-w-0 flex-col gap-2 p-3">
                      <Skel width={72} height={14} style={{ borderRadius: 4 }} />
                      <Skel width={88} height={22} style={{ borderRadius: 4 }} />
                      <Skel width="100%" height={6} style={{ borderRadius: 999 }} />
                      <Skel width={96} height={12} style={{ borderRadius: 3 }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-black/10 pt-5 lg:grid-cols-3 dark:border-[#1F2C42]">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="lp-dash-progress-skel-tile flex gap-3 p-3">
                    <Skel width={34} height={34} style={{ borderRadius: 8 }} />
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <Skel width="70%" height={13} style={{ borderRadius: 3 }} />
                      <Skel width="55%" height={15} style={{ borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              className="lp-dash-drill-panel lp-dash-drill-panel--skel flex min-w-0 flex-col gap-5 overflow-hidden rounded-sm border border-[#1e2939] p-4 sm:gap-6 sm:p-6"
              aria-hidden
            >
              <header className="flex flex-wrap items-center justify-between gap-3">
                <Skel width={96} height={22} style={{ borderRadius: 6 }} />
                <div className="flex gap-2">
                  <Skel width={44} height={32} style={{ borderRadius: 8 }} />
                  <Skel width={44} height={32} style={{ borderRadius: 8 }} />
                </div>
              </header>

              <div className="lp-dash-drill-skel-inner flex flex-col gap-4 rounded-xl border p-4 sm:p-5">
                <div className="flex flex-wrap gap-2">
                  <Skel width={56} height={24} style={{ borderRadius: 6 }} />
                  <Skel width={48} height={24} style={{ borderRadius: 6 }} />
                  <Skel width={52} height={24} style={{ borderRadius: 6 }} />
                </div>
                <Skel width="88%" height={22} style={{ borderRadius: 4 }} />
                <Skel width="100%" height={14} style={{ borderRadius: 3 }} />
                <Skel width="96%" height={14} style={{ borderRadius: 3 }} />
                <Skel width="100%" height={40} style={{ borderRadius: 10, marginTop: 4 }} />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <Skel width={64} height={18} style={{ borderRadius: 4 }} />
                  <Skel width={72} height={12} style={{ borderRadius: 3 }} />
                </div>
                <div className="grid grid-cols-5 gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="lp-dash-drill-skel-tile flex aspect-square items-center justify-center"
                    >
                      <Skel width={40} height={40} style={{ borderRadius: 10 }} />
                    </div>
                  ))}
                </div>
                <Skel width="100%" height={8} style={{ borderRadius: 4 }} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
