import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

type MediaProps = {
  src: string;
  label: string;
  className?: string;
};

export default function MediaPlaceholder({
  src,
  label,
  className = ""
}: MediaProps) {
  const exists = fs.existsSync(
    path.join(
      process.cwd(),
      "public",
      src.replace(/^\/+/, "")
    )
  );

  return (
    <div className={`media-placeholder ${className}`}>
      {exists ? (
        <Image
          src={src}
          alt={label}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div className="media-placeholder-content">
          <ImageIcon size={30} strokeWidth={1.2} />
          <span>{label}</span>
          <small>{src.split("/").pop()}</small>
        </div>
      )}
    </div>
  );
}
