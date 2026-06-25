import { ChangeEvent, useRef, useState } from "react";
import { UploadConfig } from "../data/portfolioContent";
import { isUploadConfigured, uploadToCloudinary } from "../utils/cloudinaryUpload";

type UploadFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  config: UploadConfig;
  placeholder?: string;
  accept?: string;
  hint?: string;
};

export default function UploadField({
  label,
  value,
  onChange,
  config,
  placeholder,
  accept = "image/*",
  hint,
}: UploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [thumbFailed, setThumbFailed] = useState(false);
  const configured = isUploadConfigured(config);

  const handlePick = () => {
    if (!configured || uploading) return;
    inputRef.current?.click();
  };

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    const result = await uploadToCloudinary(file, config);
    setUploading(false);
    if (result.ok && result.url) {
      setThumbFailed(false);
      onChange(result.url);
    } else {
      setError(result.error || "Upload failed.");
    }
  };

  return (
    <div className="admin-upload">
      <div className="admin-upload-head">
        <span className="admin-upload-label">{label}</span>
        <div className="admin-upload-thumb" aria-hidden={!value}>
          {value && !thumbFailed ? (
            <img
              src={value}
              alt=""
              onError={() => setThumbFailed(true)}
            />
          ) : (
            <span className="admin-upload-thumb-empty">{thumbFailed ? "broken" : "no media"}</span>
          )}
        </div>
      </div>

      <div className="admin-upload-controls">
        <input
          className="admin-upload-url"
          value={value}
          placeholder={placeholder || "Paste URL or upload a file"}
          onChange={(e) => {
            setThumbFailed(false);
            onChange(e.target.value);
          }}
        />
        <button
          type="button"
          className="admin-upload-btn"
          onClick={handlePick}
          disabled={!configured || uploading}
          title={configured ? "Upload to Cloudinary" : "Configure Cloudinary in Uploads tab"}
        >
          {uploading ? <span className="admin-upload-spinner" aria-hidden="true" /> : null}
          {uploading ? "Uploading…" : "Upload"}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFile}
        hidden
        aria-hidden="true"
      />

      {!configured && (
        <p className="admin-upload-note is-warn">Configure Cloudinary in Uploads tab</p>
      )}
      {hint && configured && <p className="admin-upload-note">{hint}</p>}
      {error && <p className="admin-upload-note is-error">{error}</p>}
    </div>
  );
}
