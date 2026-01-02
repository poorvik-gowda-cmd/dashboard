import { useEffect, useState } from "react";
import { getToken } from "./auth/auth";

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");

  // Load USER bookmarks
  useEffect(() => {
    fetch(`http://localhost:5000/user/bookmarks?search=${search}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    })
      .then(res => res.json())
      .then(data => setBookmarks(data));
  }, [search]);

  // Add USER bookmark
  const addBookmark = () => {
    if (!title || !url) return;

    fetch("http://localhost:5000/user/bookmarks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ title, url })
    })
      .then(res => res.json())
      .then(newBookmark => {
        setBookmarks([...bookmarks, newBookmark]);
        setTitle("");
        setUrl("");
      });
  };

  // Delete USER bookmark
  const deleteBookmark = (id) => {
    fetch(`http://localhost:5000/user/bookmarks/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }).then(() => {
      setBookmarks(bookmarks.filter(b => b._id !== id));
    });
  };

  return (
    <>
      <input
        type="text"
        placeholder="Search bookmarks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />
      <button onClick={addBookmark}>Add</button>

      <ul>
        {bookmarks.map(b => (
          <li key={b._id}>
            <a href={b.url} target="_blank" rel="noreferrer">
              {b.title}
            </a>
            <button onClick={() => deleteBookmark(b._id)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
}
