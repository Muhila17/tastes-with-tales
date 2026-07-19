// =========================
// CART VARIABLES
// =========================

let cart = [];

let cartFood = "";
let cartPrice = 0;
let cartGST = 0;
let cartTotal = 0;
let cartImage = "";

// =========================
// OPEN ORDER POPUP
// =========================

function openOrder(foodName, price, image){

    cartFood = foodName;
    cartPrice = price;
    cartGST = price * 0.05;
    cartTotal = cartPrice + cartGST;
    cartImage = image;

    document.getElementById("foodImage").src = image;

    document.getElementById("foodName").innerHTML =
    "<b>Food :</b> " + foodName;

    document.getElementById("foodPrice").innerHTML =
    "<b>Price :</b> ₹" + price;

    document.getElementById("foodGST").innerHTML =
    "<b>GST (5%) :</b> ₹" + cartGST.toFixed(2);

    document.getElementById("foodTotal").innerHTML =
    "<b>Total :</b> ₹" + cartTotal.toFixed(2);

    document.getElementById("orderPopup").style.display = "flex";
}

// =========================
// CLOSE ORDER POPUP
// =========================

function closePopup(){

    document.getElementById("orderPopup").style.display = "none";

}

// =========================
// ADD TO CART
// =========================

function addToCart(){

    let existing = cart.find(item => item.food === cartFood);

    if(existing){

        existing.qty++;

    }else{

        cart.push({

            food: cartFood,
            price: cartPrice,
            gst: cartGST,
            total: cartTotal,
            image: cartImage,
            qty: 1

        });

    }

    document.getElementById("cartCount").innerHTML = cart.length;

    closePopup();

    showCart();

}

// =========================
// SHOW CART
// =========================

function showCart(){

    let output = "";
    let grandTotal = 0;

    if(cart.length === 0){

    document.getElementById("cartItems").innerHTML = `

        <div class="empty-cart">

            <div class="empty-icon">🛒</div>

            <h2>Your Cart is Empty</h2>

            <p>Add your favourite dishes</p>

        </div>

    `;

    document.getElementById("grandTotal").innerHTML = "";

    return;
}
    cart.forEach(function(item,index){

        let total = item.total * item.qty;

        grandTotal += total;

        output += `

        <div class="cart-card">

        <img src="${item.image}" width="120">

        <h3>${item.food}</h3>

        <p>Quantity : ${item.qty}</p>

        <p>Price : ₹${item.price}</p>

        <p>GST : ₹${item.gst.toFixed(2)}</p>

        <p>Total : ₹${total.toFixed(2)}</p>

        <button onclick="removeItem(${index})">

        Remove

        </button>

        </div>

        `;

    });

    document.getElementById("cartItems").innerHTML = output;

    document.getElementById("grandTotal").innerHTML =
    "<b>Grand Total : ₹" + grandTotal.toFixed(2) + "</b>";

}

// =========================
// REMOVE ITEM
// =========================

function removeItem(index){

    cart.splice(index,1);

    document.getElementById("cartCount").innerHTML = cart.length;

    showCart();

}

// =========================
// OPEN CART
// =========================

document.addEventListener("DOMContentLoaded",function(){

    document.getElementById("cartBtn").onclick = function(e){

        e.preventDefault();

        document.getElementById("cartPopup").style.display="flex";

        showCart();

    };

    document.getElementById("placeBtn").onclick = addToCart;

    document.getElementById("cancelBtn").onclick = function(){

        closePopup();

        document.getElementById("cancelPopup").style.display="flex";

    };

    document.getElementById("finalOrderBtn").onclick = function(){

        if(cart.length==0){

            alert("Cart is Empty");

            return;

        }

        document.getElementById("cartPopup").style.display="none";

        document.getElementById("successPopup").style.display="flex";

        cart=[];

        document.getElementById("cartCount").innerHTML="0";

        showCart();

    };

});

// =========================
// CLOSE CART
// =========================

function closeCart(){

    document.getElementById("cartPopup").style.display="none";

}

// =========================
// SUCCESS POPUP
// =========================

function closeSuccess(){

    document.getElementById("successPopup").style.display="none";

}

// =========================
// CANCEL POPUP
// =========================

function closeCancel(){

    document.getElementById("cancelPopup").style.display="none";

}