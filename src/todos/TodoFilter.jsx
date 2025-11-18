import { useRef } from "react";
import Button from "../Button.jsx";

function TodoFilter(props) {
  const search = useRef();

  function searchitems() {
    props.searchTodoList(search.current.value);
  }

  return (
    <div className="flex gap-2 my-4">
      <input className="border-2 rounded-sm" ref={search} type="text" />
      <Button buttonClick={() => searchitems()} label={"Search"} />
      <Button
        buttonClick={() => props.allButtonClick()}
        label={"All"}
        buttonType={"secondary"}
      />
      <Button
        buttonClick={() => props.pendingButtonClick()}
        label={"Pending"}
        buttonType={"primary"}
      />
      <Button buttonClick={() => props.completedButtonClick()} label={"Done"} />
    </div>
  );
}

export default TodoFilter;
