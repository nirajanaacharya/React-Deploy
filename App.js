import React from "react";
import { createRoot } from "react-dom/client";

const vehicleDetails = (props) => {
    return(
        React.createElement(
            "div",
            {className ="Vehicle-Bg"},
            [
                React.createElement("h1", {}, "Vehicles with: " ,props.tyre , "are Sick!");
                React.createElement("p", {}, props.description)
            ]
        )
    )
}

const App = ()=>{
    return (
        React.createElement("div", {}, [
            // React.createElement(vehicleDetails ,{tyre : 3, description : "Helpful for disabled Persons but others are whack!"} );
            React.createElement(vehicleDetails,{tyre: 4, description: "Safe and are Much Faster"})
            React.createElement(vehicleDetails,{tyre: 2, description: "Sick but not safe , Not Recommended , esp in highways "})

        ])
    )
}



const root = document.getElementById("root");
const container = document.createRoot(root);
root.render(React.createElement(App)));


// // create element
// const h1Element = React.createElement("h1", null, "Hello");

// // render to DOM
// root.render(h1Element);
