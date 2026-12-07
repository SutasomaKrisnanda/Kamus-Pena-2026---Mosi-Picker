export function Ornaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="parchment-texture absolute inset-0" />

      <svg
        className="absolute -left-16 -top-10 h-[42vh] w-[36vw] text-crimson opacity-[0.075]"
        viewBox="0 0 420 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M-20 96C32 96 58 72 58 44C58 23 43 8 23 8C7 8 -4 19 -4 33C-4 44 4 53 15 53C24 53 31 46 31 38" />
          <path d="M58 44C84 44 98 27 98 8" />
          <path d="M-20 150C50 150 86 120 86 84C86 64 101 48 122 48C142 48 157 63 157 83C157 98 146 110 131 110" />
          <path d="M86 84C117 84 136 65 136 41C136 26 147 14 162 14" />
          <path d="M-20 208C65 208 112 170 112 128C112 103 132 82 158 82C180 82 198 99 198 121C198 138 185 151 168 151" />
          <path d="M112 128C148 128 172 104 172 75C172 54 188 37 209 37" />
          <path d="M24 300C24 264 49 236 84 236C113 236 137 259 137 288" />
          <path d="M137 252C137 224 158 202 186 202C211 202 231 222 231 248" />
          <path d="M18 263C46 263 66 244 66 220" />
          <path d="M211 202C238 202 259 182 259 155C259 137 273 123 291 123" />
        </g>
      </svg>

      <svg
        className="absolute -right-24 top-6 h-[46vh] w-[38vw] text-gold-dark opacity-[0.09]"
        viewBox="0 0 460 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M480 105C424 105 394 78 394 48C394 26 410 10 431 10C448 10 460 22 460 37C460 49 451 58 439 58C429 58 421 50 421 41" />
          <path d="M394 48C366 48 350 30 350 10" />
          <path d="M480 166C404 166 364 132 364 92C364 70 348 53 325 53C303 53 287 69 287 91C287 107 299 120 315 120" />
          <path d="M364 92C330 92 309 71 309 45C309 28 297 15 281 15" />
          <path d="M480 226C388 226 337 185 337 139C337 112 315 89 287 89C263 89 244 108 244 132C244 150 258 164 276 164" />
          <path d="M337 139C299 139 272 113 272 81C272 58 255 40 232 40" />
          <path d="M330 320C330 280 300 250 262 250C230 250 204 276 204 308" />
          <path d="M204 270C204 240 181 216 151 216C124 216 102 238 102 266" />
          <path d="M385 280C354 280 332 259 332 233" />
        </g>
      </svg>

      <svg
        className="absolute bottom-0 left-1/2 h-[25vh] w-[115vw] -translate-x-1/2 text-crimson-deep opacity-[0.055]"
        viewBox="0 0 1400 260"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 260V220C80 190 132 208 190 184C253 158 284 105 350 124C408 141 438 190 497 180C553 171 582 124 640 112C699 100 724 148 784 154C844 160 873 120 934 124C1004 129 1026 178 1093 175C1152 172 1180 137 1245 144C1303 151 1344 181 1400 168V260H0Z"
          fill="currentColor"
        />
        <path
          d="M0 260V244C96 222 151 238 221 217C292 196 324 156 390 169C457 182 489 222 552 214C619 205 649 169 713 160C777 151 803 188 866 193C929 198 957 166 1021 169C1085 172 1113 210 1178 208C1240 206 1272 179 1333 185C1360 188 1382 197 1400 204V260H0Z"
          fill="currentColor"
        />
      </svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(56,4,4,0.1)_100%)]" />
    </div>
  );
}
