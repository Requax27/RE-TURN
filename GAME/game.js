let canvas = document.getElementById("P2");
	
let ctx = canvas.getContext("2d");

var x = 0
var y = 0

function movemove(event) {
  if (event.code === "ArrowRight") {
    x = x+1
    console.log(x)
    console.log(y)
  } else if (event.code === "ArrowLeft") {
    x = x-1
    console.log(x)
    console.log(y)
  } else if (event.code === "ArrowDown") {
    y = y+1
    console.log(x)
    console.log(y)
  } else if (event.code === "ArrowUp") {
    y = y-1
    console.log(x)
    console.log(y)
  }
}