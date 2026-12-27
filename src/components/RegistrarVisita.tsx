"use client";

import { useEffect } from "react";
import { registrarVisitaPagina } from "@/lib/track-event";

export function RegistrarVisita() {
  useEffect(() => {
    registrarVisitaPagina();
  }, []);

  return null;
}
