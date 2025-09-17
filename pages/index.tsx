import { useState } from "react";
import styles from "../styles/Home.module.css";

export default function Home() {
  const [url, setUrl] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [uuid, setUuid] = useState<string | null>(null);

  //extractUUID grabs the last uuid of length 36 from the URL and pattern matches to the 8-4-4-4-12 pattern of garage UUIDs
  function extractUUID(url: string): string | null {
    try {
      const parsed = new URL(url);
  
      // enforce domain check
      if (parsed.hostname !== "www.shopgarage.com" && parsed.hostname !== "shopgarage.com") {
        return null;
      }
  
      // extract UUID
      const match = url.match(
        /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
      );
      return match ? match[0] : null;
    } catch {
      return null;
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const extracted = extractUUID(url);
    if (!extracted) {
      alert("Please paste a valid Garage listing URL.");
      return;
    }
    setUuid(extracted);
    setShowPopup(true);
  };

  const handlePreview = () => {
    if (uuid) window.open(`/api/invoice/${uuid}?mode=inline`, "_blank");
    setShowPopup(false);
  };

  const handleDownload = () => {
    if (uuid) window.open(`/api/invoice/${uuid}?mode=download`, "_blank");
    setShowPopup(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Garage Invoice Generator</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            placeholder="Paste Garage truck listing URL..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Get PDF Invoice
          </button>
        </form>
      </div>

      {/* Custom Popup */}
      {showPopup && (
      <div className={styles.popupOverlay}>
        <div className={styles.popup}>
          {/* Close "X" */}
          <button
            className={styles.closeButton}
            onClick={() => setShowPopup(false)}
          >
            ×
          </button>

          <h2>What would you like to do?</h2>
          <div className={styles.popupActions}>
            <button onClick={handlePreview} className={styles.button}>
              Preview
            </button>
            <button onClick={handleDownload} className={styles.button}>
              Download
            </button>
          </div>
        </div>
      </div>
    )}
    </div>
  );
}
