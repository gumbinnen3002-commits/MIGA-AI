"use client";

import { FormEvent, useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
type Staff = { role: "creator" | "developer"; name: string };
type Release = { id: number; version: string; notes: string; status: string; created_by: string };
type Knowledge = { id: number; title: string; content: string; status: string; created_by: string };

export default function Studio() {
  const [token, setToken] = useState("");
  const [staff, setStaff] = useState<Staff | null>(null);
  const [releases, setReleases] = useState<Release[]>([]);
  const [knowledge, setKnowledge] = useState<Knowledge[]>([]);
  const [version, setVersion] = useState("1.0.1");
  const [notes, setNotes] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function call(path: string, method = "GET", body?: unknown) {
    const response = await fetch(`${API}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Studio request failed.");
    return data;
  }

  async function refresh() {
    const [r, k] = await Promise.all([call("/api/studio/releases"), call("/api/studio/knowledge")]);
    setReleases(r); setKnowledge(k);
  }

  async function signIn(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch(`${API}/api/studio/me`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not sign in.");
      setStaff(data); await refresh(); setMessage("Signed in. Draft changes stay private until a creator publishes them.");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Sign-in failed."); }
    finally { setBusy(false); }
  }

  async function createRelease(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try { await call("/api/studio/releases", "POST", { version, notes }); await refresh(); setMessage("Draft release created."); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Could not create release."); }
    finally { setBusy(false); }
  }

  async function addKnowledge(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try { await call("/api/studio/knowledge", "POST", { title, content }); setTitle(""); setContent(""); await refresh(); setMessage("Knowledge saved as a private draft."); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Could not save knowledge."); }
    finally { setBusy(false); }
  }

  async function publish(path: string) {
    setBusy(true); setMessage("");
    try { await call(path, "POST"); await refresh(); setMessage("Published successfully."); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Publish failed."); }
    finally { setBusy(false); }
  }

  return <main className="studioShell">
    <header className="studioHeader"><a href="/" className="brand"><span className="logo">M</span><b>MIGA</b></a><span>Creator Studio · 1.0 foundation</span></header>
    <section className="studioContent">
      <h1>Creator Studio</h1>
      <p className="studioMuted">One permanent MIGA project. Prepare and test future releases here; public production changes only after a creator publishes.</p>
      {!staff ? <form className="studioPanel" onSubmit={signIn}>
        <h2>Staff sign-in</h2><label>Private Studio access token</label>
        <input type="password" value={token} onChange={e=>setToken(e.target.value)} placeholder="Enter your private token" autoComplete="off" />
        <button className="send" disabled={!token || busy}>{busy ? "Checking…" : "Sign in"}</button>
        <p className="studioMuted small">Tokens are configured by the site operator on the backend. Never share them or put them in GitHub.</p>
      </form> : <>
        <div className="studioWelcome">Signed in as <b>{staff.name}</b> · Role: <b>{staff.role}</b> <button className="textButton" onClick={()=>{setStaff(null);setToken("");}}>Sign out</button></div>
        <div className="studioGrid">
          <form className="studioPanel" onSubmit={createRelease}><h2>Prepare a release</h2><label>Version</label><input value={version} onChange={e=>setVersion(e.target.value)} pattern="[0-9]+\.[0-9]+\.[0-9]+" required/><label>Release notes</label><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="What changed?"/><button className="send" disabled={busy}>Save private draft</button></form>
          <form className="studioPanel" onSubmit={addKnowledge}><h2>Shared knowledge base</h2><label>Title</label><input value={title} onChange={e=>setTitle(e.target.value)} required/><label>Knowledge content</label><textarea value={content} onChange={e=>setContent(e.target.value)} required placeholder="Add reviewed information for MIGA…"/><button className="send" disabled={busy}>Save knowledge draft</button></form>
        </div>
        <section className="studioPanel"><h2>Release pipeline</h2>{releases.length===0?<p className="studioMuted">No draft releases yet.</p>:releases.map(r=><div className="studioListRow" key={r.id}><div><b>MIGA {r.version}</b><p className="studioMuted small">{r.status} · by {r.created_by} · {r.notes}</p></div>{staff.role==="creator" && r.status!=="published" && <button className="send" disabled={busy} onClick={()=>publish(`/api/studio/releases/${r.id}/publish`)}>Publish</button>}</div>)}</section>
        <section className="studioPanel"><h2>Knowledge approval</h2>{knowledge.length===0?<p className="studioMuted">No knowledge entries yet.</p>:knowledge.map(k=><div className="studioListRow" key={k.id}><div><b>{k.title}</b><p className="studioMuted small">{k.status} · by {k.created_by}</p></div>{staff.role==="creator" && k.status!=="published" && <button className="send" disabled={busy} onClick={()=>publish(`/api/studio/knowledge/${k.id}/publish`)}>Approve & publish</button>}</div>)}</section>
      </>}
      {message && <p className="studioMessage">{message}</p>}
    </section>
  </main>;
}
