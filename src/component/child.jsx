import React from "react";

function Child({ data, sendDataToParent }) {
    const handleClick = () => {
        sendDataToParent("Hello from Child Component!");
    }
    const [text, setText] = React.useState("");

  return (
    <div style={{ border:'solid 2px red'}}>
      <h2>Child Component</h2>
      <p>{data}</p>
      <input type="text" placeholder="Type something..." onChange={(e) => setText(e.target.value)} />
      <button onClick={handleClick}> send data TO parent</button>

      <p>Hello Text: {text}</p>
    </div>
  );
}

export default Child;