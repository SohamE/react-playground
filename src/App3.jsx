import { useEffect, useState } from "react";
import Shape from "./components/Shape";

const BOX_DATA = [1, 1, 0, 1];

const App = () => {
  return <Shape data={BOX_DATA} />;
};

export default App;
