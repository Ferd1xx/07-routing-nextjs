"use client";

import { fetchNoteById } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import css from "./NoteDetails.module.css";

export default function NoteDetailsClient() {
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
      <div className={css.container}>
        <div className={css.loading}>
          <p>Loading note details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={css.container}>
        <ErrorMessage text="Failed to load note details. Please try again." />
        <button className={css.backBtn} onClick={handleBack}>
          Go Back
        </button>
      </div>
    );
  }

  if (!note) {
    return (
      <div className={css.container}>
        <ErrorMessage text="Note not found." />
        <button className={css.backBtn} onClick={handleBack}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <>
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
    </>
  );
}
