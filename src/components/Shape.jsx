import { useState, useRef } from "react";

const Box = ({ active, selected, identifier, setOrder }) => {
  const [select, setSelect] = useState(selected);

  return (
    <div
      style={{
        width: 50,
        height: 50,
        border: active ? "1px solid black" : "none",
        margin: 10,
        backgroundColor: select ? "green" : "white",
      }}
      onClick={() => {
        setSelect(true);
        setOrder(identifier);
      }}
    ></div>
  );
};

const Shape = ({ data }) => {
  let selectOrder = useRef([]);

  const setOrder = (id) => {
    selectOrder.current.push(id);
    if (selectOrder.current.length == 3) triggerDeselect();
  };

  const triggerDeselect = () => {
    console.log(selectOrder.current);
  };

  return (
    <div>
      {data.map((val, index) => (
        <Box
          key={index}
          identifier={index}
          active={val == 1}
          selected={false}
          setOrder={setOrder}
        />
      ))}
    </div>
  );
};

export default Shape;
