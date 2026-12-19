"use client";

import { ImagePlus, LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import { api, errorMessage } from "@/lib/api";

interface Props {
  value: string;
  onChange: (url: string) => void;
  error?: string;
  disabled?: boolean;
}

/** Uploads to ImgBB through the API, so the ImgBB key never reaches the browser. */
export function AvatarField({ value, onChange, error, disabled }: Props) {
  const id = useId();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function upload(file?: File) {
    if (!file) return;
    setUploadError("");
    if (file.size > 2 * 1024 * 1024) return setUploadError("The image must be 2 MB or smaller");
    setUploading(true);
    try {
      const form = new FormData();
      form.set("image", file);
      onChange((await api<{ url: string }>("/uploads/avatar", { method: "POST", body: form })).url);
    } catch (e) {
      setUploadError(errorMessage(e));
    } finally {
      setUploading(false);
    }
  }

  const message = uploadError || error;
  return (
    <div className="flex items-center gap-4">
      <span className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-dashed border-ink/25 bg-saline">
        {uploading ? (
          <LoaderCircle className="size-6 animate-spin" />
        ) : value ? (
          <img src={value} alt="Your avatar" className="size-full object-cover" />
        ) : (
          <ImagePlus className="size-6 text-ink-soft" />
        )}
      </span>
      <div>
        <label htmlFor={id} className="text-sm font-semibold">
          Avatar photo
        </label>
        <input
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={disabled || uploading}
          onChange={(e) => void upload(e.target.files?.[0])}
          className="mt-1 block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-line file:bg-white file:px-3 file:py-1.5 file:font-semibold disabled:opacity-60"
        />
        <p className={message ? "mt-1 text-sm text-cell" : "mt-1 text-sm text-ink-soft"} role={message ? "alert" : undefined}>
          {message || "JPG, PNG or WebP, up to 2 MB"}
        </p>
      </div>
    </div>
  );
}
