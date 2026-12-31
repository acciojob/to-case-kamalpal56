function toCase(text) {
  // write your code here
	let l=text.toLowerCase(text);
	let u=text.toUpperCase(text);
	return `${l}-${u}`;
}

// DO not change the code below

const text = prompt("Enter text:");  
alert(toCase(text));
