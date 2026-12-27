"use client";

import { useId, useRef, useState } from "react";
import { CheckCircle2, Download, Phone, User, X } from "@/lib/icons";
import { useEarlyClick } from "@/lib/useEarlyClick";

const inputClass =
  "w-full bg-[#131F46] border border-white/25 focus:border-pink-500 rounded-xl pl-10 pr-4 py-3 text-base text-white placeholder-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500/30";

/** "Download PDF" button that asks for a name and number before the file downloads. */
export default function PolicyDownload({ docId, title }) {
  const dialogRef = useRef(null);
  const headingId = useId();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const open = () => {
    setError("");
    setUrl("");
    if (!dialogRef.current.open) dialogRef.current.showModal();
  };
  const close = () => dialogRef.current.close();
  const earlyId = `policy-${docId}`;
  useEarlyClick(earlyId, open);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, phone } = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/policy-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ docId, name, phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setUrl(data.url);
      // Sent as an attachment, so the browser downloads it and stays on this page
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof TypeError || !err.message ? "Could not connect. Please try again." : err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        data-early-click={earlyId}
        onClick={open}
        aria-label={`Download ${title} PDF`}
        className="btn-glow-pink px-6 py-3.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Download PDF</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-[#0B132B] border border-white/20 p-0 text-left text-white backdrop:bg-black/85"
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <h2 id={headingId} className="pr-12 text-xl sm:text-2xl font-black tracking-tight">
            {url ? "Your download has started" : `Download ${title}`}
          </h2>

          {url ? (
            <div className="mt-4 space-y-5" role="status">
              <p className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>Thank you. If the PDF did not download, use the button below.</span>
              </p>
              <a href={url} className="btn-glow-pink w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2.5">
                <Download className="w-4 h-4" />
                <span>Download again</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <p className="text-sm text-gray-300 leading-relaxed">Enter your name and number to download the PDF.</p>
              <label className="block text-sm font-semibold">
                Your name
                <span className="relative block mt-2">
                  <User className="w-4 h-4 text-pink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" className={inputClass} />
                </span>
              </label>
              <label className="block text-sm font-semibold">
                Phone number
                <span className="relative block mt-2">
                  <Phone className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input name="phone" type="tel" required maxLength={25} autoComplete="tel" className={inputClass} />
                </span>
              </label>
              {error && <p role="alert" className="text-sm font-semibold text-pink-300">{error}</p>}
              <button
                type="submit"
                disabled={sending}
                className="btn-glow-pink w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>{sending ? "Please wait..." : "Download PDF"}</span>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
