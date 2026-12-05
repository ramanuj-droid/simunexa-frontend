
import "./IntroSection.scss";

const IntroSection = () => {
  return (
    <section className="auth-intro">
      <div className="auth-intro__content">
        {/* BRAND */}
        <div className="auth-intro__brand">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse
              cx="24"
              cy="24"
              rx="8"
              ry="21"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <ellipse
              cx="24"
              cy="24"
              rx="8"
              ry="21"
              transform="rotate(60 24 24)"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <ellipse
              cx="24"
              cy="24"
              rx="8"
              ry="21"
              transform="rotate(120 24 24)"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle cx="24" cy="24" r="3" fill="currentColor" />
          </svg>

          <span>SimuNexa</span>
        </div>

        {/* INTRO TEXT */}
        <div className="auth-intro__heading">
          <h1>
            Learn Engineering
            <br />
            by <span>Doing</span>
          </h1>

          <p>
            Interactive simulations, virtual experiments,
            and real-world learning for students and educators.
          </p>
        </div>

        {/* ENGINEERING VISUAL */}
        <div className="auth-intro__visual">
          <div className="auth-intro__floating-icon auth-intro__floating-icon--chart">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M7 39V27h8v12H7ZM20 39V17h8v22h-8ZM33 39V7h8v32h-8Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="auth-intro__floating-icon auth-intro__floating-icon--flask">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M17 6h14M21 6v14L9 39c-1 2 0 4 3 4h24c3 0 4-2 3-4L27 20V6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 33h18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="auth-intro__floating-icon auth-intro__floating-icon--settings">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M24 5v5m0 28v5M5 24h5m28 0h5M10.5 10.5l3.6 3.6m19.8 19.8 3.6 3.6m0-27-3.6 3.6m-19.8 19.8-3.6 3.6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                cx="24"
                cy="24"
                r="12"
                stroke="currentColor"
                strokeWidth="3"
              />
              <circle cx="24" cy="24" r="4" fill="currentColor" />
            </svg>
          </div>

          <div className="auth-intro__floating-icon auth-intro__floating-icon--chip">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect
                x="12"
                y="12"
                width="24"
                height="24"
                rx="3"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <rect
                x="18"
                y="18"
                width="12"
                height="12"
                rx="1"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M17 5v7m7-7v7m7-7v7M17 36v7m7-7v7m7-7v7M5 17h7m-7 7h7m-7 7h7m24-14h7m-7 7h7m-7 7h7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* LAPTOP */}
          <div className="auth-intro__laptop">
            <div className="auth-intro__laptop-screen">
              <div className="auth-intro__screen-sidebar">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="auth-intro__screen-main">
                <div className="auth-intro__atom">
                  <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
                    <ellipse
                      cx="90"
                      cy="90"
                      rx="24"
                      ry="78"
                      stroke="#56C9FF"
                      strokeWidth="3"
                    />
                    <ellipse
                      cx="90"
                      cy="90"
                      rx="24"
                      ry="78"
                      transform="rotate(60 90 90)"
                      stroke="#56C9FF"
                      strokeWidth="3"
                    />
                    <ellipse
                      cx="90"
                      cy="90"
                      rx="24"
                      ry="78"
                      transform="rotate(120 90 90)"
                      stroke="#56C9FF"
                      strokeWidth="3"
                    />
                    <circle cx="90" cy="90" r="9" fill="#7CE3FF" />
                    <circle cx="90" cy="12" r="5" fill="#7CE3FF" />
                    <circle cx="22" cy="129" r="5" fill="#7CE3FF" />
                    <circle cx="158" cy="129" r="5" fill="#7CE3FF" />
                  </svg>
                </div>
              </div>

              <div className="auth-intro__screen-card">
                <span />
                <svg viewBox="0 0 70 35" fill="none" aria-hidden="true">
                  <path
                    d="M2 25C10 25 10 7 18 7s8 20 16 20S42 9 50 9s10 16 18 16"
                    stroke="#59D4FF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="auth-intro__laptop-base" />
          </div>

          {/* BOOKS */}
          <div className="auth-intro__books">
            <div />
            <div />
            <div />
          </div>

          {/* LAB FLASK */}
          <div className="auth-intro__lab-flask">
            <svg viewBox="0 0 80 110" fill="none" aria-hidden="true">
              <path
                d="M28 5h24M32 5v35L10 91c-3 6 1 12 8 12h44c7 0 11-6 8-12L48 40V5"
                stroke="#D8EEFF"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M20 78h40l10 19H10l10-19Z"
                fill="#27A9F5"
                opacity=".8"
              />
              <path
                d="M20 78h40"
                stroke="#9AE5FF"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>

        {/* FEATURES */}
        <div className="auth-intro__features">
          <div className="auth-intro__feature">
            <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path
                d="M22 6 34 18 17 35l-7-7L22 6Z"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="m22 6 7-3 8 8-3 7M10 28l-6 2-1 7 7-1 2-6"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <circle cx="27" cy="13" r="2" fill="currentColor" />
            </svg>
            <span>Interactive<br />Experiments</span>
          </div>

          <div className="auth-intro__feature">
            <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path
                d="m20 4 16 9-16 9L4 13l16-9Z"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="m4 20 16 9 16-9M4 27l16 9 16-9"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
            </svg>
            <span>Multiple<br />Subjects</span>
          </div>

          <div className="auth-intro__feature">
            <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path
                d="m3 14 17-9 17 9-17 9L3 14Z"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinejoin="round"
              />
              <path
                d="M10 18v9c6 7 14 7 20 0v-9M37 14v13"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </svg>
            <span>Learn<br />Anywhere</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
