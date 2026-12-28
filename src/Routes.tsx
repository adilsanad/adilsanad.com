import { useEffect, useState } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router";
import { AnimatePresence } from "framer-motion";
import Home from "./Home/Home";
import AAIWebapp from "./projects/AAIWebapp";
import AAIWebsite from "./projects/AAIWebsite";
import CRCreatorApp from "./projects/CRCreatorApp";
import CRDashboard from "./projects/CRDashboard";
import CRWebsite from "./projects/CRWebsite";
import Pagr from "./projects/Pagr";
import DesignSystem from "./projects/jurisphere/DesignSystem";
import ParallelReview from "./projects/jurisphere/ParallelReview";
import UnifiedAssistant from "./projects/jurisphere/UnifiedAssistant";
import LoadingScreen from "./components/LoadingScreen";
import { preload } from "./utils/preload";

// The home page has its own loader, so only visits that start elsewhere need the loading screen.
const startsAtHome = () => /^(#\/?(#.*)?)?$/.test(window.location.hash);

/** Opens each page at the top, unless the link points to part of it. */
const ScrollToTop = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (!hash) window.scrollTo(0, 0);
    }, [pathname, hash]);
    return null;
};

const AppRoutes = () => {
    const [isLoading, setIsLoading] = useState(() => !startsAtHome());

    useEffect(() => {
        if (isLoading) preload({ atLeast: 500 }).then(() => setIsLoading(false));
    }, [isLoading]);

    return (
        <>
            <AnimatePresence mode="wait">{isLoading && <LoadingScreen key="loading" />}</AnimatePresence>
            {!isLoading && (
                <HashRouter basename="/">
                    <ScrollToTop />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/jurisphere-assistant" element={<UnifiedAssistant />} />
                        <Route path="/jurisphere-design-system" element={<DesignSystem />} />
                        <Route path="/jurisphere-parallel-review" element={<ParallelReview />} />
                        <Route path="/aai-webapp-revamp" element={<AAIWebapp />} />
                        <Route path="/aai-website-refresh" element={<AAIWebsite />} />
                        <Route path="/pagr" element={<Pagr />} />
                        <Route path="/creatorain-dashboard" element={<CRDashboard />} />
                        <Route path="/creatorain-website" element={<CRWebsite />} />
                        <Route path="/creatorain-creator-app" element={<CRCreatorApp />} />
                    </Routes>
                </HashRouter>
            )}
        </>
    );
};

export default AppRoutes;
