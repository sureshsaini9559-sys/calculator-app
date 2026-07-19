import Display from "./component/display";
import ButtonsContainer from "./component/ButtonsContainer";
import styles from "./App.module.css";
import { useState } from "react";
//import { Button } from "bootstrap";
function App() {
  const [calVal, setCalVal] = useState("");
  const onBottonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const rejult = eval(calVal);
      setCalVal(rejult);
    } else {
      const newDisplayVlue = calVal + buttonText;
      setCalVal(newDisplayVlue);
    }
  };
  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonsContainer onBottonClick={onBottonClick}></ButtonsContainer>
    </div>
  );
}

export default App;
