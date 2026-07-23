"use client";

import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import React, { ReactNode } from "react";

interface TransitionLinkProps extends LinkProps {
  children: ReactNode;
  href: string;
  className?: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const TransitionLink = ({ children, href, className, ...props }: TransitionLinkProps) => {
  const router = useRouter();

  const handleTransition = async (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();

    const body = document.querySelector("body");
    if (!body) return;

    // Create the black overlay element
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100vw";
    overlay.style.height = "100vh";
    overlay.style.backgroundColor = "black";
    overlay.style.zIndex = "9999";
    overlay.style.transformOrigin = "right";
    overlay.style.transform = "scaleX(0)";
    overlay.style.transition = "transform 800ms cubic-bezier(0.87, 0, 0.13, 1)";
    
    body.appendChild(overlay);

    // Trigger slide in
    requestAnimationFrame(() => {
      overlay.style.transform = "scaleX(1)";
    });

    // Wait for animation to finish
    await sleep(800);

    // Push new route
    router.push(href);

    // Clean up
    setTimeout(() => {
        overlay.remove();
    }, 100);
  };

  return (
    <Link {...props} href={href} onClick={handleTransition} className={className}>
      {children}
    </Link>
  );
};
