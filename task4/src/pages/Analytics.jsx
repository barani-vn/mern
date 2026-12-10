
function Analytics() {
    const stats = [
        { title: "Total Tasks", number: 20, color: "#4f46e5" },
        { title: "Completed", number: 12, color: "#16a34a" },
        { title: "Pending", number: 5, color: "#ea580c" },
        { title: "In Progress", number: 3, color: "#0891b2" }
    ];

    return (
        <div style={styles.container}>
            <h1>Task Analytics</h1>
            <p>Track your productivity and monitor your progress.</p>

            <div style={styles.grid}>
                {stats.map((item, index) => (
                    <div
                        key={index}
                        style={{
                            ...styles.card,
                            borderTop: `5px solid ${item.color}`
                        }}
                    >
                        <h3>{item.title}</h3>
                        <h1 style={{ color: item.color }}>
                            {item.number}
                        </h1>
                    </div>
                ))}
            </div>

            <div style={styles.progress}>
                <h2>Overall Progress</h2>
                <h3>60% Completed</h3>

                <div style={styles.bar}>
                    <div style={styles.fill}></div>
                </div>

                <p>Great job! Keep completing your tasks.</p>
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: "30px",
        backgroundColor: "#f4f6fb",
        minHeight: "100vh"
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "20px",
        marginTop: "30px"
    },
    card: {
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px #ddd"
    },
    progress: {
        backgroundColor: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "30px"
    },
    bar: {
        height: "15px",
        backgroundColor: "#ddd",
        borderRadius: "10px"
    },
    fill: {
        width: "60%",
        height: "15px",
        backgroundColor: "#16a34a",
        borderRadius: "10px"
    }
};

export default Analytics;
