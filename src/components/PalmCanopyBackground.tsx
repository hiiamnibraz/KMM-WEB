export function PalmCanopyBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Deep jungle ambient depth gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(28, 74, 42, 0.42) 0%, rgba(6, 17, 11, 0) 70%), radial-gradient(ellipse 65% 45% at 85% 90%, rgba(110, 74, 34, 0.16) 0%, rgba(6, 17, 11, 0) 65%)',
        }}
      />

      {/* Top-left subtle Kerala coconut palm frond silhouette */}
      <svg
        viewBox="0 0 420 380"
        fill="none"
        className="absolute -top-6 -left-8 h-64 w-64 text-[#0F2A1A] opacity-70 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]"
      >
        <path
          d="M-10 10C75 24 148 56 218 118C164 96 112 88 52 94C118 116 172 152 214 206C160 174 106 158 46 156C106 184 152 224 182 282C132 238 82 214 20 208C70 244 104 288 122 346C78 294 34 264 -16 254V10H-10Z"
          fill="currentColor"
        />
        <path
          d="M14 0C108 6 196 28 282 78C222 58 164 52 96 62C176 74 242 106 294 158C232 128 170 116 104 120"
          stroke="#194228"
          strokeWidth="2"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Top-right subtle Kerala coconut palm frond silhouette */}
      <svg
        viewBox="0 0 420 380"
        fill="none"
        className="absolute -top-6 -right-8 h-64 w-64 -scale-x-100 text-[#0F2A1A] opacity-70 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]"
      >
        <path
          d="M-10 10C75 24 148 56 218 118C164 96 112 88 52 94C118 116 172 152 214 206C160 174 106 158 46 156C106 184 152 224 182 282C132 238 82 214 20 208C70 244 104 288 122 346C78 294 34 264 -16 254V10H-10Z"
          fill="currentColor"
        />
        <path
          d="M14 0C108 6 196 28 282 78C222 58 164 52 96 62C176 74 242 106 294 158C232 128 170 116 104 120"
          stroke="#194228"
          strokeWidth="2"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Bottom tropical undergrowth ridge silhouette */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
        className="absolute right-0 bottom-0 left-0 h-28 w-full text-[#040B07] opacity-85 sm:h-36"
      >
        <path
          d="M0 160V92C58 76 116 98 174 114C230 82 288 70 352 94C418 118 476 80 546 68C618 56 684 96 756 106C828 116 892 70 964 78C1036 86 1094 118 1166 102C1242 86 1316 58 1384 82C1408 90 1426 98 1440 104V160H0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
