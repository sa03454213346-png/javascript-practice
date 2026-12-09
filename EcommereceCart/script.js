const products = [
    { id: 1, name: "Mobile", price: 29.99 },
    { id: 2, name: "Headphones", price: 19.99 },
    { id: 3, name: "Chromebook", price: 59.999 },
  ];

const cart = JSON.parse(localStorage.getItem("cart")) || [];


const productList = document.querySelector("#product-list");
const cartItems   = document.querySelector("#cart-items");
const emptyCart   = document.querySelector("#empty-cart");
const totalPrice  = document.querySelector("#total-price");
const checkoutBtn = document.querySelector("#checkout-btn");
function renderproduct() {
    products.forEach(product => {
        const productdiv=document.createElement("div")
        productdiv.innerHTML=`
        ${product.name} ${product.price}$
        <button data-id="${product.id}">Add to Cart</button>
        `
        productList.append(productdiv)
    });
}

productList.addEventListener("click",(e)=>{
      if (e.target.tagName==="BUTTON") {
       const id= e.target.getAttribute("data-id") 
        const product=products.find(p => p.id === Number(id))
        const cartvar=cart.find(item => item.id===product.id)
        if(cartvar){
            cartvar.qty++
        }else{
            cart.push({ ...product, qty: 1 })
        }
    }
    console.log(cart)
    rendercart()
})
function rendercart(){
    cartItems.innerHTML=""
    let total=0
    if (cart.length===0) {
        emptyCart.textContent="no item in cart"
    }else{
        emptyCart.textContent=""
    }
    cart.forEach(item => {
        total+=item.price*item.qty
        const cartdiv=document.createElement("div")
        cartdiv.innerHTML = `${item.name} x${item.qty} ${(item.price * item.qty).toFixed(2)}$ <button data-id="${item.id}">Remove</button>`
        cartItems.append(cartdiv)
    });

   totalPrice.textContent = total.toFixed(2)
   localStorage.setItem("cart", JSON.stringify(cart))
}

cartItems.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        const id = Number(e.target.getAttribute("data-id"))
        const index = cart.findIndex(item => item.id === id)
        if (index !== -1) cart.splice(index, 1)
        rendercart()
    }
})
 checkoutBtn.addEventListener("click", () => {
    cart.length = 0        
    rendercart()        
   alert("Order placed!") 
 })
renderproduct()
rendercart()