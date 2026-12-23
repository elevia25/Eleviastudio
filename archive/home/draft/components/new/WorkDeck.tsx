"use client";

import { motion } from "framer-motion";
import { CircleLink } from "./motion/CircleLink";
import { Picture } from "./Picture";
import { deck } from "../../lib/content";

const card =
  "absolute left-1/2 flex items-center justify-center overflow-hidden rounded-[28px] text-[14px]";

const transition = { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] as const };

/** Rotate first, then slide along the tilted axis, as in the design. */
const fanOrder = ({ x, y, rotate }: { x?: unknown; y?: unknown; rotate?: unknown }) =>
  `rotate(${rotate ?? 0}) translate(${x ?? 0}, ${y ?? 0})`;

/** Three stacked cards that fan out when the deck is hovered. */
export function WorkDeck() {
  return (
    <div className="relative h-[470px] min-w-0 flex-[1.3_1_520px] sm:h-[640px]">
      <motion.div
        initial="rest"
        animate="rest"
        whileHover="fan"
        className="absolute inset-x-0 top-0 h-[640px]"
      >
        <div className="absolute inset-0 origin-top max-sm:scale-[.74]">
          <motion.div
            variants={{
              rest: { rotate: "-8deg", x: "-70px", y: "0px" },
              fan: { rotate: "-14deg", x: "-120px", y: "-10px" },
            }}
            transition={transition}
            transformTemplate={fanOrder}
            className={`${card} top-[60px] -ml-[170px] h-[480px] w-[340px] bg-navy text-cream shadow-[0_30px_60px_rgba(27,38,41,.25)]`}
          >
            <Picture {...deck.left} sizes="340px" />
          </motion.div>
          <motion.div
            variants={{
              rest: { rotate: "8deg", x: "70px", y: "0px" },
              fan: { rotate: "14deg", x: "120px", y: "-10px" },
            }}
            transition={transition}
            transformTemplate={fanOrder}
            className={`${card} top-[60px] -ml-[170px] h-[480px] w-[340px] bg-taupe shadow-[0_30px_60px_rgba(27,38,41,.25)]`}
          >
            <Picture {...deck.right} sizes="340px" />
          </motion.div>
          <motion.div
            variants={{ rest: { y: 0 }, fan: { y: -30 } }}
            transition={transition}
            className={`${card} top-[40px] -ml-[180px] h-[500px] w-[360px] bg-ink text-sand shadow-[0_30px_60px_rgba(27,38,41,.35)]`}
          >
            <Picture {...deck.front} sizes="360px" />
          </motion.div>
          <CircleLink
            href="#work"
            className="absolute right-[4%] bottom-[30px] z-3 size-[140px] text-[16px]"
          >
            All
            <br />
            case studies ↗
          </CircleLink>
        </div>
      </motion.div>
    </div>
  );
}
