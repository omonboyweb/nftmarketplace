import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../src/layouts/main-layout";
import { Home } from "./pages/home/home";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
