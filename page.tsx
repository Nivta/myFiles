"use client";

import { useMemo, useRef, useState } from "react";
import "./globals.css";

type FileItem = {
  id: number;
  name: string;
  size: string;
  date: string;
  type: string;
};

export default function Home() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (selected: FileList | null) => {
    if (!selected) return;

    const newFiles: FileItem[] = Array.from(selected).map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      date: new Date().toLocaleDateString("he-IL"),
      type: file.name.split(".").pop()?.toLowerCase() || "file",
    }));

    setFiles((previous) => [...newFiles, ...previous]);
  };

  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesSearch = file.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "all" || file.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [files, search, filter]);

  const copyLink = async (id: number) => {
    const link = `${window.location.origin}/download/${id}`;
    await navigator.clipboard.writeText(link);
    alert("הקישור הועתק!");
  };

  const deleteFile = (id: number) => {
    setFiles((previous) => previous.filter((file) => file.id !== id));
  };

  return (
    <main className="dashboard" dir="rtl">
      <header className="navbar">
        <div className="logo">
          <span>☁</span> MyFiles
        </div>

        <nav>
          <a className="active">בית</a>
          <a href="#files">הקבצים שלי</a>
          <a href="#about">אודות</a>
        </nav>

        <button className="login-button">🔒 כניסת מנהל</button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>העלאה ושיתוף קבצים בקלות</h1>
          <p>העלו קבצים מכל סוג, וקבלו קישור להורדה ושיתוף עם אחרים</p>

          <div
            className="upload-box"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleUpload(e.dataTransfer.files);
            }}
          >
            <div className="upload-icon">☁️</div>
            <h3>גרירה ושחרור קבצים כאן</h3>
            <p>או</p>

            <button
              className="primary-button"
              onClick={() => inputRef.current?.click()}
            >
              📁 בחירת קבצים
            </button>

            <input
              ref={inputRef}
              type="file"
              multiple
              hidden
              onChange={(e) => {
                handleUpload(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          <small>תמיכה בקבצים: EXE, ZIP, RAR, PDF, DOCX, תמונות ועוד</small>
        </div>
      </section>

      <section className="content" id="files">
        <aside className="info-card" id="about">
          <h2>מידע חשוב</h2>

          <div className="info-item">
            <span>🛡️</span>
            <div>
              <strong>קבצים מאובטחים</strong>
              <p>ניהול הרשאות וגישה לקבצים</p>
            </div>
          </div>

          <div className="info-item">
            <span>🔗</span>
            <div>
              <strong>קישור לשיתוף</strong>
              <p>שתפו קישור להורדה</p>
            </div>
          </div>

          <div className="info-item">
            <span>📁</span>
            <div>
              <strong>כל סוגי הקבצים</strong>
              <p>כולל EXE ותוכנות</p>
            </div>
          </div>

          <div className="storage">
            <strong>שטח אחסון בשימוש</strong>
            <h2 dir="ltr">0 MB / 1 GB</h2>
            <div className="progress">
              <div />
            </div>
            <small>0%</small>
          </div>
        </aside>

        <div className="files-card">
          <div className="toolbar">
            <input
              type="text"
              placeholder="חיפוש קבצים..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">כל הקבצים</option>
              <option value="exe">EXE</option>
              <option value="zip">ZIP</option>
              <option value="pdf">PDF</option>
              <option value="rar">RAR</option>
            </select>
          </div>

          <div className="table-header">
            <span>שם הקובץ</span>
            <span>גודל</span>
            <span>תאריך העלאה</span>
            <span>קישור שיתוף</span>
            <span>פעולות</span>
          </div>

          {filteredFiles.length === 0 ? (
            <div className="empty">
              <span>📂</span>
              <h3>עדיין אין קבצים</h3>
              <p>העלה קובץ ראשון כדי להתחיל</p>
            </div>
          ) : (
            filteredFiles.map((file) => (
              <div className="file-row" key={file.id}>
                <strong>📄 {file.name}</strong>
                <span>{file.size}</span>
                <span>{file.date}</span>

                <button
                  className="share-button"
                  onClick={() => copyLink(file.id)}
                >
                  🔗 העתק קישור
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteFile(file.id)}
                >
                  🗑 מחיקה
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <footer>MyFiles © 2026 | מערכת שיתוף קבצים</footer>
    </main>
  );
}
