"use client";
import NotesPage from "./notes/page";
import Header from './components/header/Header';
import DrawerNotes from "./components/drawer/DrawerNotes";
import { useEffect, useState, useMemo } from "react";

type sortOptionsType = {
  date: 'asc' | 'desc';
  content: string;
  types: string[];
}

type Note = {
  id: number | string;
  title?: string;
  description?: string;
  url?: string;
  type?: string;
  createdAt?: string;
  updatedAt?: string;
};

export const sortOptionsInitialState: sortOptionsType = {
  date: 'desc',
  content: '',
  types: [],
}

const getNoteTimestamp = (note: Note): number => {
  const createdOrUpdated = note.createdAt || note.updatedAt;
  if (createdOrUpdated) {
    const time = new Date(createdOrUpdated).getTime();
    if (!Number.isNaN(time)) {
      return time;
    }
  }

  if (typeof note.id === 'number') {
    return note.id;
  }

  const idAsNumber = Number(note.id);
  return Number.isNaN(idAsNumber) ? 0 : idAsNumber;
};

const sortNote = (notes: Note[], sortOptions: sortOptionsType): Note[] => {
  const query = sortOptions.content.trim().toLowerCase();
  const selectedTypes = sortOptions.types;

  const filteredByContent = query
    ? notes.filter((note) => {
      const title = (note.title || '').toLowerCase();
      const description = (note.description || '').toLowerCase();
      return title.includes(query) || description.includes(query);
    })
    : notes;

  const filteredNotes = selectedTypes.length
    ? filteredByContent.filter((note) => selectedTypes.includes(note.type || ''))
    : filteredByContent;

  return [...filteredNotes].sort((a, b) => {
    const dateA = getNoteTimestamp(a);
    const dateB = getNoteTimestamp(b);
    return sortOptions.date === 'asc' ? dateA - dateB : dateB - dateA;
  });
};

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [notesForEdit, setNotesForEdit] = useState<Note | null>(null);
  const [sortOptions, setSortOptions] = useState<sortOptionsType>(sortOptionsInitialState);

  const getNotes = async () => {
    try {
      const response = await fetch("http://localhost:3001/notes");
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching notes:", error);
      return [];
    }
  }

  const sortedAndFilteredNotes = useMemo(() => sortNote(notes, sortOptions), [notes, sortOptions]);
  const availableTypes = useMemo(() => {
    const uniqueTypes = new Set(
      notes
        .map((note) => note.type)
        .filter((type): type is string => Boolean(type))
    );

    return [...uniqueTypes].sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const refreshNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  const handleDeleteNote = async (id: number | string) => {
    try {
      await fetch(`http://localhost:3001/notes/${id}`, { method: 'DELETE' });
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handleOpenEditNote = (note: Note) => {
    setNotesForEdit(note);
  };

  const handleCloseEditNote = () => {
    setNotesForEdit(null);
  };

  useEffect(() => {
    let isMounted = true;

    const loadNotes = async () => {
      const data = await getNotes();
      if (isMounted) {
        setNotes(data);
      }
    };

    void loadNotes();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#e0f2fe_0%,_#f8fafc_40%,_#fff7ed_100%)] px-4 py-6">
      <div className="container mx-auto min-h-[calc(100vh-3rem)] rounded-3xl border border-white/70 bg-white/55 p-4 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] backdrop-blur-sm">
        <Header 
          getNotes={refreshNotes}
          availableTypes={availableTypes}
          onSearchContent={(value) => setSortOptions((prev) => ({ ...prev, content: value }))}
          onFilterTypesChange={(types) => setSortOptions((prev) => ({ ...prev, types }))}
        />
        <NotesPage
          notes={sortedAndFilteredNotes}
          onEditNote={handleOpenEditNote}
          onDeleteNote={handleDeleteNote}
        />
        <DrawerNotes
          open={Boolean(notesForEdit)}
          onClose={handleCloseEditNote}
          noteId={notesForEdit?.id}
          title={notesForEdit?.title}
          description={notesForEdit?.description}
          type={notesForEdit?.type}
          url={notesForEdit?.url}
          onSaved={refreshNotes}
        />
      </div>
    </div>
  );
}
