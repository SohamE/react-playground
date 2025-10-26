import Header from "./components/Header";
import { BrowserRouter, withRouter } from "react-router-dom";
function App() {
  const HeaderWithRouter = withRouter(Header);
  return (
    <BrowserRouter>
      <HeaderWithRouter />
    </BrowserRouter>
  );
}

export default App;
