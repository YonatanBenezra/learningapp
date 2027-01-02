import "./scoreboard.css";

export function ScoreboardSkeleton() {
  return (
    <div aria-busy="true">
      <div className="lp-sb-hero">
        <div className="lp-sb-container lp-sb-hero__inner">
          <div>
            <div className="lp-sb-skel mb-3 h-4 w-32 rounded" />
            <div className="lp-sb-skel h-10 w-48 max-w-full rounded" />
            <div className="lp-sb-skel mt-3 h-4 w-64 max-w-full rounded" />
          </div>
          <div className="lp-sb-hero__stats">
            <div className="lp-sb-skel h-[4.25rem] rounded" />
            <div className="lp-sb-skel h-[4.25rem] rounded" />
            <div className="lp-sb-skel h-[4.25rem] rounded" />
          </div>
        </div>
      </div>

      <div className="lp-sb-container lp-sb-bento">
        <div className="lp-sb-skel lp-sb-panel h-[360px] rounded-xl" />
        <div className="hidden lp-sb-bento__aside lp-sb-skel h-[360px] rounded-xl min-[1100px]:block" />
      </div>

      <div className="lp-sb-container lp-sb-toolbar mt-8">
        <div className="lp-sb-skel h-11 rounded-full" />
      </div>
    </div>
  );
}