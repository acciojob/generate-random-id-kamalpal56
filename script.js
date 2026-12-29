function makeid(l) {
  // write your code here
	let ans="";
	let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    for(let i=0; i<l; i++){
		ans+=str.charAt(
			Math.floor(Math.random()*str.length);
		)
}
	return ans;
}

// Do not change the code below. 
const l = prompt("Enter a number."); 
alert(makeid(l));
