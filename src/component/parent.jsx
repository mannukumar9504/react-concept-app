import React from "react";
import Child from "./child";
import ExampleComponent from "./lifecycledemo";

function Parent() {
    const message = "Hello from Parent Component!";
    const [childMessage, setChildMessage] = React.useState("");
    const handleChildData = (childData) => {
        setChildMessage(childData);
        console.log("Data received from child:", childData);
    };

  return (
    <div style={{ border: '20px solid #ccc', padding: '20px' }}>
      <h1>Parent Component</h1>
      {childMessage.length > 0 && <p>message frm child component: {childMessage}</p>}
      <Child data={message}  sendDataToParent={handleChildData}   />
      <ExampleComponent /> {/* Render the lifecycle demo component */}  
    </div>
  );
}       
export default Parent;