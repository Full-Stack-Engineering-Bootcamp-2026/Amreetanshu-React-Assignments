import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Detail from "./pages/Details";
import Login from "./components/Login";
import Cards from "./pages/Cards"
import Files from "./pages/Files"
import Buttons from "./pages/Buttons";
import Modals from "./pages/Modals";
import Chart from "./pages/Charts"
import Table from "./pages/Table"
import Error from "./pages/Error"
import Create from "./pages/CreateAcc"
import Forgot from "./pages/Forgot"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="detail" element={<Detail />} />
          <Route path="login" element={<Login />} />
          <Route path="cards" element={<Cards/>}/>
          <Route path="files" element={<Files/>}/>
          <Route path="buttons" element={<Buttons/>}/>
          <Route path="modals" element={<Modals/>}/>
          <Route path="chart" element={<Chart/>}/>
          <Route path="table" element={<Table/>}/>
          <Route path="error" element={<Error/>}/>
          <Route path="create" element={<Create/>}/>
          <Route path="forgot" element={<Forgot/>}/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;