import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(useGSAP, CustomEase);

/** Same curve as CSS `ease-in-out`. */
CustomEase.create("cssInOut", "0.42,0,0.58,1");

/** Looping motion only runs for visitors who haven't asked for less of it. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, useGSAP };
