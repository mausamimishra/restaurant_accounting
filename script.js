const form = document.getElementById("orderForm");

let totalSales = 15000;
let totalOrders = 120;

form.addEventListener("submit", function(e){

e.preventDefault();

let price = document.getElementById("price").value;

totalSales = totalSales + Number(price);
totalOrders = totalOrders + 1;

document.getElementById("sales").innerText = "₹" + totalSales;
document.getElementById("orders").innerText = totalOrders;

alert("Bill Generated Successfully");

});


// Chart

const ctx = document.getElementById('salesChart');

new Chart(ctx, {
type: 'bar',

data: {
labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],

datasets: [{
label: 'Sales',

data: [5000,7000,8000,6000,9000,11000,15000],

backgroundColor:[
'#3498db',
'#2ecc71',
'#f1c40f',
'#e67e22',
'#9b59b6',
'#1abc9c',
'#e74c3c'
]

}]
},

options:{
responsive:true
}

});