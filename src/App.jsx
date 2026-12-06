
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import Header from "./layout/Header";
import PageContent from "./layout/PageContent";
import Footer from "./layout/Footer";

import { verifyToken } from "./store/client/clientThunks";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(verifyToken());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <div className="flex-1">
        <PageContent />
      </div>
      <Footer />
    </div>
  );
}

export default App;
