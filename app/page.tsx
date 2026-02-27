"use client";
import Image from "next/image";
import NotesPage from "./notes/page";
import Header from './components/header/Header';
import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [notesForEdit, setNotesForEdit] = useState(null);

  const getNotes = async () => {
    try {
      const response = await fetch("http://localhost:3001/notes");
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  }

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#e0f2fe_0%,_#f8fafc_40%,_#fff7ed_100%)] px-4 py-6">
      <div className="container mx-auto min-h-[calc(100vh-3rem)] rounded-3xl border border-white/70 bg-white/55 p-4 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] backdrop-blur-sm">
        <Header />
        <NotesPage notes={notes} />
      </div>
    </div>
  );
}
