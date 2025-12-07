import { useContext } from "react";
import { AppContext } from "../../../AppContext/AppContext";

function Button() {
  const { setCopyRight } = useContext(AppContext);

  return (
    <button
      onClick={() => {
        setCopyRight("No copyright");
      }}
    >
      Click
    </button>
  );
}

export default Button;
