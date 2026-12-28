import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import Layout from "./Layout";

import { useEffect, useState } from "react";
import { HashRouter, useLocation } from "react-router";
import AAIWebapp from "./projects/AAIWebapp";
import AAIWebsite from "./projects/AAIWebsite";
import Pagr from "./projects/Pagr";
import CRDashboard from "./projects/CRDashboard";
import CRWebsite from "./projects/CRWebsite";
import CRCreatorApp from "./projects/CRCreatorApp";
import UnifiedAssistant from "./projects/jurisphere/UnifiedAssistant";
import DesignSystem from "./projects/jurisphere/DesignSystem";
import ParallelReview from "./projects/jurisphere/ParallelReview";
import LoadingScreen from "./components/LoadingScreen";
import { preload } from "./utils/preload";
import { AnimatePresence } from "framer-motion";

// The home page has its own loader, so only visits that start elsewhere need the loading screen.
const startsAtHome = () => /^(#\/?(#.*)?)?$/.test(window.location.hash);

const AppRoutes = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [isLoading, setIsLoading] = useState(() => !startsAtHome());
  
  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    setIsMobile(/android|iphone|ipad|ipod|blackberry|opera mini|iemobile|mobile/i.test(userAgent));
  }, []);

  useEffect(() => {
    if (isLoading) preload({ atLeast: 500 }).then(() => setIsLoading(false));
  }, [isLoading]);

  const ScrollToTop = () => {
    const location = useLocation();

    useEffect(() => {
      // Only scroll to top if it's not a hash link navigation (which starts with #)
      if (!location.hash) {
        window.scrollTo(0, 0);
      }
    }, [location]);

    return null;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" />
        )}
      </AnimatePresence>
      
      {!isLoading && (
        <HashRouter basename="/">
          <ScrollToTop />
          <Layout isMobile={isMobile}>
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/jurisphere-assistant" element={<UnifiedAssistant isMobile={isMobile}/>} />
              <Route path="/jurisphere-design-system" element={<DesignSystem isMobile={isMobile}/>} />
              <Route path="/jurisphere-parallel-review" element={<ParallelReview isMobile={isMobile}/>} />
              <Route path="/aai-webapp-revamp" element={<AAIWebapp isMobile={isMobile}/>} />
              <Route path="/aai-website-refresh" element={<AAIWebsite isMobile={isMobile}/>}/>
              <Route path="/pagr" element={<Pagr isMobile={isMobile}/>} />
              <Route path="/creatorain-dashboard" element={<CRDashboard isMobile={isMobile}/>} />
              <Route path="/creatorain-website" element={<CRWebsite isMobile={isMobile}/>} />
              <Route path="/creatorain-creator-app" element={<CRCreatorApp isMobile={isMobile}/>} />
            </Routes>
          </Layout>
        </HashRouter>
      )}
    </>
  );
};

export default AppRoutes;
