import { createRoot } from "react-dom/client";

const root = document.getElementById("root");
if (!root) throw new Error("Snapshot gallery root is missing");
const { SnapshotGallery } = await import("./components/SnapshotGallery");
createRoot(root).render(<SnapshotGallery />);
