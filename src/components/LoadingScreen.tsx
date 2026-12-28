import { motion } from "framer-motion";
import GlassPinwheel from "../Home/components/GlassPinwheel";
import "../Home/landing.css";

/** Shown when someone arrives on a project page. The home page uses its own glass as the loader. */
const LoadingScreen = () => (
    <motion.div className="landing loading-screen" role="status" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <GlassPinwheel />
        <span className="sr-only">Loading</span>
    </motion.div>
);

export default LoadingScreen;
