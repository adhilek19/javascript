let r = 5;  
let p = "";

for (let i = 0; i < r; i++) {

  for (let s = 0; s < i; s++) {
    p += "  "; 
  }
  
  let total= 2 * (r - i) - 1;
  
  for (let j = 0; j < total; j++) {

    if (i === 0 || j === 0 || j === total - 1) {
      p += "*";
    } else {
      p += " ";
    }
    
    p += " ";
  }
  
  p += "\n";
}

console.log(p);
