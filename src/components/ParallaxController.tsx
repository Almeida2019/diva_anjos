"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

export default function ParallaxController() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initialize Lenis for smooth scrolling site-wide
    const lenis = new Lenis({
      lerp: 0.08, // Adjust for smooth, weighted feel
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);

    gsap.ticker.lagSmoothing(0);

    let disconnectObservers = () => {};

    // Context for easy clean up
    const ctx = gsap.context(() => {
      const animatedElements = new WeakSet<Element>();

      // 2. Global Image Class (.p-img)
      // "scale from 1.1 to 1.0 and move slightly slower (0.8x speed) than the scroll"
      // This means the image lags behind, moving DOWN relative to its container.
      const setupImageParallax = () => {
        document.querySelectorAll(".p-img").forEach((img) => {
          if (animatedElements.has(img)) return;
          animatedElements.add(img);

          const parent = img.parentElement;
          if (parent) {
            // Dynamic overflow hidden to strictly contain the scale and parallax
            parent.style.overflow = "hidden";
          }

          gsap.fromTo(
            img,
            { scale: 1.1, y: () => -window.innerHeight * 0.08 },
            {
              scale: 1.0,
              y: () => window.innerHeight * 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: parent || img,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      };

      // 3. Video Backgrounds (.p-video-section and .p-video-bg)
      // "sticky until the user scrolls past that specific section's height."
      // Since .p-video-bg is position: absolute, GSAP 'pin' creates a 0-height wrapper that collapses it. 
      // Using a translation perfectly equal to scroll distance simulates 'pin' without mutating the DOM wrapper!
      const videoSections = document.querySelectorAll(".p-video-section");
      videoSections.forEach((section) => {
        const video = section.querySelector(".p-video-bg");
        if (video) {
          // Disable GSAP for now to see if video displays natively
          /*
          gsap.fromTo(video, 
            { y: 0 },
            {
              y: () => (section as HTMLElement).offsetHeight,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true, // Recalculates exact height on window resize
              }
            }
          );
          */
        }
      });

      // 4. Efficiency & Intersection Observer
      // Pause videos when not in view, and handle reveals efficiently
      const observedElements = new WeakSet<Element>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            
            // Video autoplay management
            if (el instanceof HTMLVideoElement) {
              if (entry.isIntersecting) {
                el.play().catch(() => {});
              } else {
                el.pause();
              }
            }

            // Reveal handling
            if (entry.isIntersecting && el.classList.contains("reveal-item")) {
              el.classList.add("revealed");
              // Optional: Disconnect observer for this item if only needing to reveal once
              // observer.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );

      const observeMotionElements = () => {
        document.querySelectorAll("video, .reveal-item").forEach((el) => {
          if (observedElements.has(el)) return;
          observedElements.add(el);
          observer.observe(el);
        });
      };

      const refreshMotion = () => {
        setupImageParallax();
        observeMotionElements();
        ScrollTrigger.refresh();
      };

      refreshMotion();

      const mutationObserver = new MutationObserver(() => {
        requestAnimationFrame(refreshMotion);
      });

      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });

      disconnectObservers = () => {
        mutationObserver.disconnect();
        observer.disconnect();
      };
    });

    return () => {
      disconnectObservers();
      // Revert GSAP cleanly on unmount / route change
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, [pathname]);

  return null;
}
