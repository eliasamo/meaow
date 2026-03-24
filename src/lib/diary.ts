export interface DiaryEntry {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export async function getDiaryEntries(): Promise<DiaryEntry[]> {
  const res = await fetch("/api/diary");
  if (!res.ok) return [];
  const data = await res.json();
  return data.entries ?? [];
}

export async function getDiaryEntry(id: number): Promise<DiaryEntry | null> {
  const res = await fetch(`/api/diary/${id}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.entry ?? null;
}

export async function createDiaryEntry(content: string): Promise<DiaryEntry | null> {
  const res = await fetch("/api/diary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.entry ?? null;
}

export async function updateDiaryEntry(id: number, content: string): Promise<boolean> {
  const res = await fetch(`/api/diary/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  return res.ok;
}

export async function deleteDiaryEntry(id: number): Promise<boolean> {
  const res = await fetch(`/api/diary/${id}`, { method: "DELETE" });
  return res.ok;
}
