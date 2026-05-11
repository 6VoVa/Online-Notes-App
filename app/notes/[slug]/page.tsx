'use client';

import { Alert, Button, Card, Space, Spin, Tag } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import DrawerNotes from '../../components/drawer/DrawerNotes';

type Note = {
  id: number | string;
  title?: string;
  description?: string;
  url?: string;
  type?: string;
  createdAt?: string;
  updatedAt?: string;
};

const typeColorMap: Record<string, string> = {
  school: 'blue',
  work: 'gold',
  private: 'magenta',
  personal: 'purple',
  other: 'default',
};

export default function NoteViewPage() {
  const params = useParams<{ slug: string | string[] }>();
  const router = useRouter();

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [editOpen, setEditOpen] = useState(false);

  const slug = useMemo(() => {
    const rawSlug = params?.slug;
    const value = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;
    return value ? decodeURIComponent(value) : '';
  }, [params]);

  const loadNote = useCallback(async () => {
    if (!slug) {
      setError('Invalid note URL');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`http://localhost:3001/notes?url=${encodeURIComponent(slug)}`);
      const data = (await response.json()) as Note[];

      if (!data.length) {
        setNote(null);
        setError('Note not found');
        return;
      }

      setNote(data[0]);
    } catch {
      setError('Failed to load note');
      setNote(null);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    void loadNote();
  }, [loadNote]);

  if (loading) {
    return (
      <div className="min-h-screen p-6">
        <Spin size="large" />
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="min-h-screen p-6">
        <Space direction="vertical" size="middle">
          <Alert message={error || 'Note not found'} type="error" showIcon />
          <Button onClick={() => router.push('/')} type="primary">
            Back to notes
          </Button>
        </Space>
      </div>
    );
  }

  const noteType = note.type || 'school';
  const typeColor = typeColorMap[noteType] || 'default';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#e0f2fe_0%,_#f8fafc_40%,_#fff7ed_100%)] px-4 py-6">
      <div className="container mx-auto max-w-4xl rounded-3xl border border-white/70 bg-white/55 p-6 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] backdrop-blur-sm">
        <Space className="mb-4" wrap>
          <Button onClick={() => router.push('/')}>Back</Button>
          <Button type="primary" onClick={() => setEditOpen(true)}>
            Edit
          </Button>
          <Tag color={typeColor}>{noteType}</Tag>
        </Space>

        <Card title={note.title || 'Untitled note'} variant="borderless">
          <p className="mb-4 whitespace-pre-wrap">{note.description || 'No description'}</p>
          <p>
            Slug: <strong>{note.url || '-'}</strong>
          </p>
        </Card>
      </div>

      <DrawerNotes
        open={editOpen}
        onClose={() => setEditOpen(false)}
        noteId={note.id}
        title={note.title}
        description={note.description}
        type={note.type}
        url={note.url}
        onSaved={() => {
          setEditOpen(false);
          void loadNote();
        }}
      />
    </div>
  );
}
