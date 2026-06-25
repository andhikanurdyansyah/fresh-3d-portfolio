import { lazy, Suspense, useEffect, useState } from "react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const AdminStudio = lazy(() => import("./admin/AdminStudio"));
import { LoadingProvider } from "./context/LoadingProvider";
import { PortfolioContentProvider } from "./context/PortfolioContentProvider";
import HeadManager from "./components/HeadManager";

function useIsAdminRoute() {
  const compute = () =>
    typeof window !== "undefined" && window.location.hash.startsWith("#/admin");
  const [isAdmin, setIsAdmin] = useState<boolean>(compute);
  useEffect(() => {
    const onHash = () => setIsAdmin(compute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return isAdmin;
}

const App = () => {
  const isAdmin = useIsAdminRoute();

  return (
    <PortfolioContentProvider>
      <HeadManager />
      {isAdmin ? (
        <Suspense fallback={<div style={{ background: "#000", minHeight: "100vh" }} />}>
          <AdminStudio />
        </Suspense>
      ) : (
        <LoadingProvider>
          <Suspense>
            <MainContainer>
              <Suspense>
                <CharacterModel />
              </Suspense>
            </MainContainer>
          </Suspense>
        </LoadingProvider>
      )}
    </PortfolioContentProvider>
  );
};

export default App;
