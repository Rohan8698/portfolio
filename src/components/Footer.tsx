"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-12 border-t border-border/50 text-center text-muted-foreground">
      <p>© {year} Rohan Bachu. All rights reserved.</p>
    </footer>
  );
}