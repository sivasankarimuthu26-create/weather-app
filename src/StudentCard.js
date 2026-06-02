function StudentCard({ name, age, city, score }) {
    return (
        <div style={{ border: "1px solid #ccc", padding: "10px", 
                      margin: "10px", borderRadius: "8px" }}>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>City: {city}</p>
            <p style={{ color: score > 50 ? "green" : "red" }}>
                {score > 50 ? "PASS ✅" : "FAIL ❌"}
            </p>
        </div>
    );
}

export default StudentCard;