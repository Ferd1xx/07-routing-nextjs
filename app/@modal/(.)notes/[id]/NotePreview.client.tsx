"use client";

import { useParams, useRouter } from "next/navigation";
import css from "./NotePreview.module.css";
import Modal from "@/components/Modal/Modal";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import { fetchNoteById } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export default function NotePreviewClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  function handleBack() {
    router.back();
  }

  if (isLoading) {
    return (
      <Modal onClose={handleBack}>
        <div className={css.container}>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ 
              width: '30px', 
              height: '30px', 
              border: '3px solid #f3f3f3',
              borderTop: '3px solid #3498db',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 16px'
            }}></div>
            <p>Loading note preview...</p>
          </div>
        </div>
      </Modal>
    );
  }

  if (error) {
    return (
      <Modal onClose={handleBack}>
        <div className={css.container}>
          <ErrorMessage text="Failed to load note preview. Please try again." />
          <button className={css.backBtn} onClick={handleBack}>
            Close
          </button>
        </div>
      </Modal>
    );
  }

  if (!note) {
    return (
      <Modal onClose={handleBack}>
        <div className={css.container}>
          <ErrorMessage text="Note not found." />
          <button className={css.backBtn} onClick={handleBack}>
            Close
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal onClose={handleBack}>
      <button className={css.backBtn} onClick={handleBack}>
        Back
      </button>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>{note.createdAt}</p>
        </div>
      </div>
    </Modal>
  );
}
