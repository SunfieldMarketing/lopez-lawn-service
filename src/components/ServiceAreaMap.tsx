"use client";

import dynamic from "next/dynamic";

const MapWithNoSSR = dynamic(() => import("./ServiceAreaMapInner"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[450px] bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center flex-col gap-3">
      <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
      <p className="text-sm text-slate-400 font-semibold">Loading Service Area Map...</p>
    </div>
  ),
});

export default function ServiceAreaMap() {
  return (
    <div className="w-full h-full shadow-lg rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[450px]">
      <MapWithNoSSR />
    </div>
  );
}
