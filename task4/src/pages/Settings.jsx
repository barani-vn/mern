
import { useState } from "react";

function Settings() {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [emailUpdates, setEmailUpdates] = useState(false);

    return (
        <div style={styles.container}>
            <h1>Settings</h1>
            <p>Manage your account and application preferences.</p>

            <div style={styles.card}>
                <h2>Profile Settings</h2>
                <label>Username</label>
                <input style={styles.input} value="Barani" readOnly />

                <label>Email</label>
                <input
                    style={styles.input}
                    value="barani@example.com"
                    readOnly
                />
            </div>

            <div style={styles.card}>
                <h2>Preferences</h2>

                <label style={styles.option}>
                    <span>Enable Notifications</span>
                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={() => setNotifications(!notifications)}
                    />
                </label>

                <label style={styles.option}>
                    <span>Dark Mode</span>
                    <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                    />
                </label>

                <label style={styles.option}>
                    <span>Email Updates</span>
                    <input
                        type="checkbox"
                        checked={emailUpdates}
                        onChange={() => setEmailUpdates(!emailUpdates)}
                    />
                </label>
            </div>

            <button style={styles.button}>Save Changes</button>
        </div>
    );
}

const styles = {
    container: {
        padding: "30px",
        backgroundColor: "#f4f6fb",
        minHeight: "100vh"
    },
    card: {
        backgroundColor: "white",
        padding: "25px",
        borderRadius: "12px",
        marginTop: "20px",
        boxShadow: "0 2px 8px #ddd",
        maxWidth: "600px"
    },
    input: {
        display: "block",
        width: "100%",
        padding: "12px",
        margin: "10px 0 20px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        boxSizing: "border-box"
    },
    option: {
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 0",
        borderBottom: "1px solid #eee"
    },
    button: {
        backgroundColor: "#4f46e5",
        color: "white",
        padding: "12px 25px",
        border: "none",
        borderRadius: "7px",
        marginTop: "20px",
        cursor: "pointer"
    }
};

export default Settings;
