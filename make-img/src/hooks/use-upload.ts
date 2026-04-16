"use client";

import { useState, useCallback } from "react";

interface UploadResult {
  s3Key: string;
  s3Url: string;
  uploadId: string;
}

export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const upload = useCallback(
    async (
      file: File,
      projectId?: string,
      slotId?: string,
      role?: string
    ): Promise<UploadResult> => {
      setUploading(true);
      setProgress(20);

      const formData = new FormData();
      formData.append("file", file);
      if (projectId) formData.append("projectId", projectId);
      if (slotId) formData.append("slotId", slotId);
      if (role) formData.append("role", role);

      setProgress(50);

      const res = await fetch("/api/uploads/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        setUploading(false);
        throw new Error(err.error || "Upload failed");
      }

      const data = await res.json();
      setProgress(100);
      setUploading(false);

      return {
        s3Key: data.s3Key,
        s3Url: data.s3Url,
        uploadId: data.id,
      };
    },
    []
  );

  return { upload, uploading, progress };
}
