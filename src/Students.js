import { useState, useEffect } from "react";

function Students() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(data => {
                setPosts(data.slice(0, 10));
                setLoading(false);
            });
    }, []);

    const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <h2>Loading posts...</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>Students Page</h1>
            <input
                type="text"
                placeholder="Search posts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ padding: "8px", width: "300px",
                         marginBottom: "20px", fontSize: "16px" }}
            />
            <p>Showing {filtered.length} posts</p>
            {filtered.map(post => (
                <div key={post.id} style={{ border: "1px solid #ccc",
                     margin: "10px", padding: "10px", borderRadius: "8px" }}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
}

export default Students;