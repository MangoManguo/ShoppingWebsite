//global variables
items_container = document.getElementById("shopItems_container");
itembtns = document.getElementsByClassName("itembtn");
cartbtns = document.getElementsByClassName("addbtn");
description = document.getElementById("descBackground");
stickerBtn = document.getElementById("shopbtn1");
hoodieBtn = document.getElementById("shopbtn2");
stationaryBtn = document.getElementById("shopbtn3");
RefreshBtn = document.getElementById("shopSymbol5");
cartBtn = document.getElementById("shopSymbol6");
backBtn = document.getElementById("backbtn");
cartDisplay = document.getElementById("cartBody");
cartAmount = document.getElementById("cartAmount");
shopInput = document.getElementById("shopInput");

// event listeners
description.addEventListener("click", disappear);
stickerBtn.addEventListener("click", () => filter("sticker"));
hoodieBtn.addEventListener("click", () => filter("hoodie"));
stationaryBtn.addEventListener("click", () => filter("stationary"));
shopInput.addEventListener("input", () => searchItems(shopInput.value));
RefreshBtn.addEventListener("click", refresh);
cartBtn.addEventListener("click", display_cart);
backBtn.addEventListener("click", back_to_shop);
cartDisplay.addEventListener("click", changeQuantity);

// create item array and cart array based on the items in the shop
item_array = item_name.map((names, i) => ({
  item: items[i],
  name: names,
  class: item_class[i],
  price: item_price[i],
  quantity: item_quantity[i],
  desc: item_desc[i],
}));

item_cart = item_name.map((names) => ({
  name: names,
  quantity: 0,
}));

for (let i = 0; i < items.length; i++) {
  add_elements(i);
}

// event listener for the shop display to listen for clicks on item buttons and add to cart buttons
items_container.addEventListener("click", (e) => {
  if (e.target.classList.contains("itembtn")) desc(e);
  if (e.target.classList.contains("addbtn")) add_item(e);
});

function refresh() {
  // refresh the shop display and display all items at the shop

  items_container.innerHTML = "";
  for (i = 0; i < items.length; i++) {
    add_elements(i);
  }
}

function add_elements(i) {
  // add item elements to the shop display based on the index of the item in the items array

  items_container.innerHTML += `<div class="item"><div class="price">$${
    item_price[i]
  }</div><div class="itemimg" id="itemimg${
    i + 1
  }"><img src="imgs/placeholder.png" alt="placeholder"/></div><button class="itembtn" id="${
    i + 1
  }">${item_name[i]}</button><button class="addbtn" id="item${
    i + 1
  }">Add to Cart</button><p class="stock">stock: <span class="amount" id="quantity${
    i + 1
  }">${item_quantity[i]}</span></p></div>`;
}

function disappear() {
  // disappear item description when the description background is clicked

  description.style.display = "none";
}

function desc(event) {
  document.getElementById("itemName").innerHTML = `${
    item_name[event.target.id - 1]
  }`;
  document.getElementById("itemDesc").innerHTML = `${
    item_desc[event.target.id - 1]
  }`;
  document.getElementById("descBackground").style.display = "flex";
}

function filter(category) {
  // filter items displayed at the shop based on category selected and update the shop display

  items_container.innerHTML = "";

  for (let i = 0; i < items.length; i++) {
    if (category === "sticker" && item_array[i].class === "sticker") {
      add_elements(i);
    } else if (category === "hoodie" && item_array[i].class === "hoodie") {
      add_elements(i);
    } else if (
      category === "stationary" &&
      item_array[i].class === "stationary"
    ) {
      add_elements(i);
    }
  }
}

function add_item(event) {
  // add items to cart based on which  button is clicked and update the quantity at the shop

  let index = items.indexOf(event.target.id);
  let amount = Number(
    prompt(
      `Please input the amount of ${item_array[index].name}s you would like to add to cart.`,
    ),
  );

  console.log(amount);

  while (isNaN(amount)) {
    amount = prompt(`Please input a valid number.`);
  }

  if (amount <= item_array[index].quantity) {
    if (amount === null) {
      return;
    }
    alert(`${amount} ${item_array[index].name}s have been added to your cart.`);

    item_cart[index].quantity += amount;
    item_quantity[index] -= amount;
    item_array[index].quantity -= amount;
    document.getElementById(`quantity${index + 1}`).innerHTML =
      item_array[index].quantity;
  } else {
    alert(`Amount exceeds current quantity of ${item_array[index].name}s`);
    return;
  }

  console.log(item_cart);
  // update cart items amount

  let itemsAmount = 0;
  for (let i = 0; i < item_cart.length; i++) {
    if (item_cart[i].quantity > 0) {
      itemsAmount++;
    }
  }
  document.getElementById("cartAmount").innerHTML = itemsAmount;
}

function calculate_cost() {
  // calculate the subtotal and total cost of the items in cart and update the cost display
  let cost = 0;
  for (let i = 0; i < item_cart.length; i++) {
    index = item_name.indexOf(item_cart[i].name);
    cost += item_array[index].price * item_cart[i].quantity;
  }

  cost = cost.toFixed(2);
  document.getElementById("cartSubtotal").innerHTML = cost;
  document.getElementById("orderTotal").innerHTML = +cost + 5;
  return cost;
}

function display_cart() {
  // display the cart page and update the items in the cart display
  document.getElementById("shop").style.display = "none";
  document.getElementById("cartBackground").style.display = "flex";

  console.log(item_cart);

  document.getElementById("cartBody").innerHTML = "";

  update_cart();
  calculate_cost();
}

function update_cart() {
  // update the items in the cart display based on the items in cart
  cartDisplay.innerHTML = "";

  for (let i = 0; i < item_cart.length; i++) {
    if (item_cart[i].quantity > 0) {
      let index = item_name.indexOf(item_cart[i].name);
      let subtotal = item_array[index].price * item_cart[i].quantity;

      cartDisplay.innerHTML += `<tr><td>${item_cart[i].name}</td><td><button
      } class="minusbtn" data-name="${item_cart[i].name}">-</button> ${
        item_cart[i].quantity
      } <button class="plusbtn" data-name="${
        item_cart[i].name
      }">+</button></td><td>$${subtotal.toFixed(
        2,
      )}</td><td><button class="xbtn" data-name="${
        item_cart[i].name
      }">x</button></td></tr>`;
    }
  }
}

function back_to_shop() {
  // go back to shop from cart and update the quantity of items at the shop
  document.getElementById("shop").style.display = "flex";
  document.getElementById("cartBackground").style.display = "none";

  // update the items back at the shop
  items_container.innerHTML = "";

  for (let i = 0; i < items.length; i++) {
    add_elements(i);
  }
}

function changeQuantity(e) {
  // change the quantity of the item in cart based on which button is clicked and update the quantity back at the shop
  let itemName = e.target.dataset.name;
  let index = item_name.indexOf(itemName);

  if (index === -1) return;

  if (e.target.classList.contains("plusbtn")) {
    increaseQuantity(index);
  }

  if (e.target.classList.contains("minusbtn")) {
    decreaseQuantity(index);
  }

  if (e.target.classList.contains("xbtn")) {
    removeQuantity(index);
  }
}

function increaseQuantity(index) {
  // increase the quantity of the item in cart by 1 and update the quantity at the shop
  if (item_quantity[index] > 0) {
    item_quantity[index]--;
    item_array[index].quantity--;
    item_cart[index].quantity++;

    update_cart();
    calculate_cost();
  } else {
    alert("Item out of stock!");
  }
}

function decreaseQuantity(index) {
  // decrease the quantity of the item in cart by 1 and update the quantity back at the shop
  item_quantity[index]++;
  item_array[index].quantity++;
  item_cart[index].quantity--;

  update_cart();
  calculate_cost();

  // update cart amount display
  itemsAmount = 0;
  for (let i = 0; i < item_cart.length; i++) {
    if (item_cart[i].quantity > 0) {
      itemsAmount++;
    }
  }
  cartAmount.innerHTML = itemsAmount;
}

function removeQuantity(index) {
  // remove all of the item from cart and update the quantity back at the shop
  item_array[index].quantity += item_cart[index].quantity;
  item_quantity[index] += item_cart[index].quantity;
  item_cart[index].quantity = 0;

  update_cart();
  calculate_cost();

  // update cart amount display
  itemsAmount = 0;
  for (let i = 0; i < item_cart.length; i++) {
    if (item_cart[i].quantity > 0) {
      itemsAmount++;
    }
  }
  cartAmount.innerHTML = itemsAmount;
}

function searchItems(input) {
  // search item by name based on user input and display results
  items_container.innerHTML = "";

  for (let i = 0; i < item_array.length; i++) {
    if (item_array[i].name.toLowerCase().startsWith(input.toLowerCase())) {
      add_elements(i);
    }
  }
}
