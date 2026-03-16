let cart=[];

function addToCart(name,price){

cart.push({name,price});

alert(name+" agregado al carrito");

}

function viewCart(){

let total=0;

cart.forEach(item=>{
total+=item.price;
});

alert("Productos: "+cart.length+" Total: $"+total);

}