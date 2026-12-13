import { system } from "../../content/home.json";
import { PuzzlePlayer } from "./PuzzlePlayer";

// Keep the artwork and editable text on the server. The client only handles playback.
export function AqliroPuzzle() {
  const { puzzle } = system;
  return (
    <PuzzlePlayer>
      <h3>{system.how}</h3>
      <div className="aqp-copy">
        {system.features.map((f) => (
          <p key={f.title}>
            <b>{f.title}</b>
            {f.description.startsWith("—") ? "\u00a0" : " "}
            {f.description}
          </p>
        ))}
        <p>{system.example}</p>
      </div>
      <figure className="aqp-stage">
        <svg
          data-puzzle-scene=""
          viewBox="0 0 724 578"
          role="img"
          aria-labelledby="aqp-title aqp-description"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="aqp-title">{puzzle.title}</title>
          <desc id="aqp-description">{puzzle.description}</desc>
          <defs>
            <path
              id="aqp-base"
              d="M26 37L423 37C440.5 37 446.75 40.75 441.75 28.25C426.75 -6.75 489.25 -6.75 474.25 28.25C469.25 40.75 475.5 37 493 37L698 37L698 100C698 116 701.43 121.71 690 117.14C658 103.43 658 160.57 690 146.86C701.43 142.29 698 148 698 164L698 542L259 542C242 542 235.93 538.36 240.79 550.5C255.36 584.5 194.64 584.5 209.21 550.5C214.07 538.36 208 542 191 542L26 542L26 436C26 420 22.57 414.29 34 418.86C66 432.57 66 375.43 34 389.14C22.57 393.71 26 388 26 372L26 37Z"
            />
            <path
              id="aqp-slot"
              d="M82 94L176 94C193 94 199.07 97.64 194.21 85.5C179.64 51.5 240.36 51.5 225.79 85.5C220.93 97.64 227 94 244 94L361 94L640 94L640 212L640 244C640 260.5 636.46 266.39 648.25 261.68C681.25 247.54 681.25 306.46 648.25 292.32C636.46 287.61 640 293.5 640 310L640 343L640 454L601 454C583.5 454 577.25 450.25 582.25 462.75C597.25 497.75 534.75 497.75 549.75 462.75C554.75 450.25 548.5 454 531 454L82 454L82 343L82 310C82 293.5 85.54 287.61 73.75 292.32C40.75 306.46 40.75 247.54 73.75 261.68C85.54 266.39 82 260.5 82 244L82 212L82 94Z"
            />
            <linearGradient id="aqp-paper" x2="1" y2=".18">
              <stop stopColor="#fff8e1" />
              <stop offset=".34" stopColor="#fffef6" />
              <stop offset=".67" stopColor="#f2e6cc" />
              <stop offset="1" stopColor="#fffdf0" />
            </linearGradient>
          </defs>
          <g className="aqp-board">
            <use href="#aqp-base" fill="#29124c" y="8" />
            <use href="#aqp-base" fill="url(#aqp-paper)" className="aqp-cut" />
            <use href="#aqp-slot" fill="#3a1589" stroke="#261333" strokeWidth="5" />
            <path
              d="M56 501h128M540 501h128"
              stroke="#3d2066"
              strokeWidth="3"
              strokeDasharray="8 6"
            />
            <text x="362" y="516" fontSize="48">
              {puzzle.business}
            </text>
          </g>
          <g className="aqp-assembly">
            <g data-piece="core">
              <path
                className="aqp-cut"
                fill="#28143c"
                d="M250 212L279 212C292 212 296.64 214.79 292.93 205.5C281.79 179.5 328.21 179.5 317.07 205.5C313.36 214.79 318 212 331 212L361 212L379 212C392 212 396.64 214.79 392.93 205.5C381.79 179.5 428.21 179.5 417.07 205.5C413.36 214.79 418 212 431 212L450 212L450 249C450 263 453 268 443 264C415 252 415 302 443 290C453 286 450 291 450 305L450 343L378 343C364 343 359 340 363 350C375 378 325 378 337 350C341 340 336 343 322 343L250 343L250 305C250 291 253 286 243 290C215 302 215 252 243 264C253 268 250 263 250 249L250 212Z"
              />
              <g transform="translate(330 230) scale(.62)" fill="#64f0cf">
                <path d="M3 54V28C3 16 12 7 24 7h9v11h-9c-6 0-10 5-10 10v26zm16 0V30c0-5 3-8 8-8h6v32zm44-47v11h-5c-7 0-12 5-12 12s5 13 12 13h5v11h-6C44 54 35 44 35 30S45 7 58 7z" />
                <path d="M51 30a7 7 0 1 0 14 0 7 7 0 1 0-14 0" />
              </g>
              <text x="350" y="309" fill="#fff9e8" fontSize="44">
                {puzzle.core}
              </text>
            </g>
            <g data-piece="deals">
              <path
                className="aqp-cut"
                fill="#5cf1cf"
                d="M82 94L176 94C193 94 199.07 97.64 194.21 85.5C179.64 51.5 240.36 51.5 225.79 85.5C220.93 97.64 227 94 244 94L361 94L361 126C361 139.5 358.11 144.32 367.75 140.46C394.75 128.89 394.75 177.11 367.75 165.54C358.11 161.68 361 166.5 361 180L361 212L331 212C318 212 313.36 214.79 317.07 205.5C328.21 179.5 281.79 179.5 292.93 205.5C296.64 214.79 292 212 279 212L250 212L193 212C179.5 212 174.68 209.11 178.54 218.75C190.11 245.75 141.89 245.75 153.46 218.75C157.32 209.11 152.5 212 139 212L82 212L82 94Z"
              />
              <text x="220" y="164" fontSize="39">
                {puzzle.deals}
              </text>
            </g>
            <g data-piece="operations">
              <path
                className="aqp-cut"
                fill="#aeffeb"
                d="M361 94L640 94L640 212L572 212C558.5 212 553.68 209.11 557.54 218.75C569.11 245.75 520.89 245.75 532.46 218.75C536.32 209.11 531.5 212 518 212L450 212L431 212C418 212 413.36 214.79 417.07 205.5C428.21 179.5 381.79 179.5 392.93 205.5C396.64 214.79 392 212 379 212L361 212L361 180C361 166.5 358.11 161.68 367.75 165.54C394.75 177.11 394.75 128.89 367.75 140.46C358.11 144.32 361 139.5 361 126L361 94Z"
              />
              <text x="506" y="164" fontSize="37">
                {puzzle.operations}
              </text>
            </g>
            <g data-piece="receivables">
              <path
                className="aqp-cut"
                fill="#64f0cf"
                d="M450 212L518 212C531.5 212 536.32 209.11 532.46 218.75C520.89 245.75 569.11 245.75 557.54 218.75C553.68 209.11 558.5 212 572 212L640 212L640 244C640 260.5 636.46 266.39 648.25 261.68C681.25 247.54 681.25 306.46 648.25 292.32C636.46 287.61 640 293.5 640 310L640 343L571 343C558 343 553.36 345.79 557.07 336.5C568.21 310.5 521.79 310.5 532.93 336.5C536.64 345.79 532 343 519 343L450 343L450 305C450 291 453 286 443 290C415 302 415 252 443 264C453 268 450 263 450 249L450 212Z"
              />
              <text x="545" y="287" fontSize="30">
                {puzzle.receivables}
              </text>
            </g>
            <g data-piece="client">
              <path
                className="aqp-cut"
                fill="#87ffdf"
                d="M82 343L140 343C153 343 157.64 345.79 153.93 336.5C142.79 310.5 189.21 310.5 178.07 336.5C174.36 345.79 179 343 192 343L250 343L322 343C336 343 341 340 337 350C325 378 375 378 363 350C359 340 364 343 378 343L450 343L519 343C532 343 536.64 345.79 532.93 336.5C521.79 310.5 568.21 310.5 557.07 336.5C553.36 345.79 558 343 571 343L640 343L640 454L601 454C583.5 454 577.25 450.25 582.25 462.75C597.25 497.75 534.75 497.75 549.75 462.75C554.75 450.25 548.5 454 531 454L82 454L82 343Z"
              />
              <text x="361" y="416" fontSize="38">
                {puzzle.client}
              </text>
            </g>
            <g data-piece="bi">
              <path
                className="aqp-cut"
                fill="#bff8ff"
                d="M82 212L139 212C152.5 212 157.32 209.11 153.46 218.75C141.89 245.75 190.11 245.75 178.54 218.75C174.68 209.11 179.5 212 193 212L250 212L250 249C250 263 253 268 243 264C215 252 215 302 243 290C253 286 250 291 250 305L250 343L192 343C179 343 174.36 345.79 178.07 336.5C189.21 310.5 142.79 310.5 153.93 336.5C157.64 345.79 153 343 140 343L82 343L82 310C82 293.5 85.54 287.61 73.75 292.32C40.75 306.46 40.75 247.54 73.75 261.68C85.54 266.39 82 260.5 82 244L82 212Z"
              />
              <path d="M110 294V276 M123 294V263 M136 294V253" stroke="#261333" strokeWidth="8" />
              <text x="179" y="291" fontSize="43">
                {puzzle.bi}
              </text>
            </g>
          </g>
          <g
            className="aqp-click"
            stroke="#fff9e8"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            aria-hidden="true"
          >
            <path d="M42 36 23 11M29 51 6 45M682 511 706 529M685 494 714 491" />
          </g>
        </svg>
        <button type="button" data-puzzle-replay="" hidden>
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
          >
            <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
          </svg>
          {puzzle.replay}
        </button>
      </figure>
    </PuzzlePlayer>
  );
}
