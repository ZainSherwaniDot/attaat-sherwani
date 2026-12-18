"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Monogram from "./Monogram";
import shared from "./shared.module.css";
import styles from "./Header.module.css";

const navigation = ["Home", "About", "Expertise", "Experience", "Advisory"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section[id]");
    function updateSection() {
      const marker = window.innerHeight * 0.32;
      let active = "home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) active = section.id;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        active = "contact";
      }
      setCurrent(active);
    }

    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  return (
    <header
      className={styles.header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={`${shared.wrap} ${styles.bar}`}>
        <a href="#home" aria-label="Attaat Ahmad Sherwani, home" className={styles.logo} onClick={() => setOpen(false)}>
          <Monogram />
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="navigation"
          className={styles.toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={styles.links}
          aria-label="Main"
          data-open={open}
        >
          {navigation.map((label) => {
            const id = label.toLowerCase();
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={current === id ? "location" : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <a
          className={`${shared.button} ${styles.contact}`}
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Get in Touch <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
