const btn1 = new Button("Click me",   "3px solid black", "white", "black");
const btn2 = new Button("Press here", "3px solid red",   "red",   "white");
const btn3 = new Button("Click here", "3px solid blue",  "blue",  "lightblue");

btn1.render();
btn2.render();
btn3.render();

document.body.appendChild(document.createElement("br"));

const rBtn1 = new RoundedButton("Rounded_1", "3px solid green",  "white", "green",  "20px");
const rBtn2 = new RoundedButton("Rounded_2", "3px solid orange", "white", "orange", "20px");
const rBtn3 = new RoundedButton("Rounded_3", "3px solid gray",   "white", "gray",   "20px");

rBtn1.render();
rBtn2.render();
rBtn3.render();