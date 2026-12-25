"use client";

import { useSyncExternalStore } from "react";
import { getLooks, getServerLooks, subscribe } from "@/lib/looks";

export const useLooks = () =>
  useSyncExternalStore(subscribe, getLooks, getServerLooks);
