"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Mail } from "lucide-react";

export function BoardMemberBio({
  bio,
  name,
  role,
  imageUrl,
  linkedinUrl,
  email,
}: {
  bio: string;
  name?: string;
  role?: string;
  imageUrl?: string | null;
  linkedinUrl?: string | null;
  email?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-h-[9rem] w-full flex-col items-stretch text-left"
      >
        <div
          className="min-h-[6rem] text-left line-clamp-4 text-sm text-gray-500 tracking-tighter [&_*]:text-left [&_*]:tracking-tighter"
          dangerouslySetInnerHTML={{ __html: bio }}
        />
        <span className="mt-auto block pt-3 text-left text-xs font-bold text-[#4f17a8]">
          Read full bio
        </span>
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${name || "Board member"} full bio`}
            onClick={() => setOpen(false)}
          >
            <div
              className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 text-left shadow-2xl sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close bio"
                className="absolute right-4 top-4 rounded-full bg-gray-100 px-3 py-1 text-xl leading-none text-gray-500 hover:bg-gray-200"
              >
                ×
              </button>
              <div className="flex items-center gap-4 border-b border-gray-100 pb-5 pr-8">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt=""
                    className="h-16 w-16 rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-[#4f17a8]">
                    {name?.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F37021]">
                    {role || "Board Member"}
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#111111]">
                    {name}
                  </h3>
                </div>
                {(linkedinUrl || email) && (
                  <div className="ml-auto flex items-center gap-2 pr-8">
                    {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full bg-gray-100 px-2.5 py-1.5 text-sm font-bold text-gray-500 hover:bg-[#e8f3f8] hover:text-[#0077b5]">in</a>}
                    {email && <a href={`mailto:${email}`} aria-label={`Email ${name || "member"}`} className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-[#fff1e8] hover:text-[#F37021]"><Mail className="h-4 w-4" /></a>}
                  </div>
                )}
              </div>
              <div
                className="prose prose-sm mt-6 max-w-none text-gray-600 tracking-tight [&_*]:tracking-tight"
                dangerouslySetInnerHTML={{ __html: bio }}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
