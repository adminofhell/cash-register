let price = 19.5;
let cid = [["PENNY", 0.5], ["NICKEL", 0.05], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]];
document.getElementById("total").innerHTML+=price;
const out_field = document.getElementById("change-due");
let cash_names = ["Pennies", "Nickels", "Dimes", "Quarters", "Ones", "Fives", "Tens", "Twenties", "Hundreds"];
let cash_nominal = [0.01, 0.05, 0.1, 0.25, 1, 5, 10, 20, 100];
for(let i=0; i<cash_names.length; i++){
	//prints how many cash of different nominals do we have
	document.getElementById("board-right-screen").innerHTML+=cash_names[i]+": $"+cid[i][1]+"<br>";
}
function processInput() {
	event.preventDefault();
	let cash = parseFloat(document.getElementById("cash").value);
	if (cash < price) {
		alert("Customer does not have enough money to purchase the item");
		return "Status: INSUFFICIENT_FUNDS";
	}
	if (cash === price) {
		out_field.innerHTML = "No change due - customer paid with exact cash";
		return "Status: CLOSED";
	}
	let cash_amounts = [];
	for(let j=0; j<cid.length; j++){
		//calculates how many coins of each nominal do we have
		cash_amounts.push(Number(Math.round((cid[j][1]/cash_nominal[j]))));
	}
	//further calculations are made in cents because JS's style of working with float numbers sucks
	let dif = cash*100 - price*100;
	let to_customer=new Array(cid.length);
	for (let j=cid.length-1; j>-1; j--) {
		if (cash_nominal[j]*100>dif) {
			to_customer[j] = 0;
		}else{
			let cn_adjusted = Math.round(cash_nominal[j]*100);
			to_customer[j] = Math.min((dif - dif % cn_adjusted)/cn_adjusted, cash_amounts[j]);
			dif-=to_customer[j]*cn_adjusted;
		}
	}
	if (dif>0) {
		//if we used all the cash in cid array and still owe something to the client
		out_field.innerHTML = "Status: INSUFFICIENT_FUNDS";
	}else{
		let sum = 0;
		for (let j=cid.length-1; j>-1; j--) {
			sum+=cid[j][1];
		}
		//this if checks did we use all the cash from a cid array
		let cid_status;
		if(Number(sum.toFixed(2)) == Number((cash - price).toFixed(2))){
			cid_status = "Status: CLOSED";
		}else{
			cid_status = "Status: OPEN";
		}
		out_field.innerHTML = cid_status;
		for (let j=cid.length-1; j>-1; j--) {
			if(to_customer[j]>0){
				out_field.innerHTML += " "+cid[j][0]+": $"+(cash_nominal[j]*to_customer[j]);
			}
		}
	}
	return cid_status;
}