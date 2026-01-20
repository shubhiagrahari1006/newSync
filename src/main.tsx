import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// 🔥 ADD THIS LINE (MOST IMPORTANT)
import "./firebase/firebaseConfig";

createRoot(document.getElementById("root")!).render(<App />);
