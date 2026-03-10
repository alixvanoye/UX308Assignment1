let currentState = welcoming;

let order = resetOrder();

function resetOrder() {
  return {
    items: [],
    currentItem: null
  };
}

export function handleInput(sInput) {
  return currentState(sInput ?? "");
}

export function clearInput() {
  currentState = welcoming;
  order = resetOrder();
}

function normalizeInput(sInput) {
  return sInput.toLowerCase().trim();
}

function addItemToOrder() {
  if (order.currentItem) {
    order.items.push(order.currentItem);
    order.currentItem = null;
  }
}

function formatOrderSummary() {
  let summary = [];

  for (let i = 0; i < order.items.length; i++) {
    let item = order.items[i];
    let line = `${i + 1}. ${item.main}`;

    if (item.side) {
      line += ` + ${item.side}`;
    }

    if (item.drink) {
      line += ` + ${item.drink}`;
    }

    summary.push(line);
  }

  return summary;
}

function welcoming() {
  let aReturn = [];
  order = resetOrder();
  currentState = choosingMain;

  aReturn.push("Welcome to Alix's Kitchen");
  aReturn.push("Order your favourite takeout dishes right here by text.");
  aReturn.push("What would you like to order?");
  aReturn.push("Reply with: burger, pizza, tacos, or pasta");

  return aReturn;
}

function choosingMain(sInput) {
  let aReturn = [];
  let choice = normalizeInput(sInput);

  if (
    choice !== "burger" &&
    choice !== "pizza" &&
    choice !== "tacos" &&
    choice !== "pasta"
  ) {
    aReturn.push("Sorry, I didn't catch that.");
    aReturn.push("Please reply with: burger, pizza, tacos, or pasta");
    return aReturn;
  }

  order.currentItem = {
    main: choice,
    side: null,
    drink: null
  };

  currentState = upsellSide;

  aReturn.push(`Great choice! - 1 ${choice} added.`);
  aReturn.push("Would you like to add a side?");
  aReturn.push("Reply with: fries, salad, garlic bread, or no");

  return aReturn;
}

function upsellSide(sInput) {
  let aReturn = [];
  let choice = normalizeInput(sInput);

  if (
    choice !== "fries" &&
    choice !== "salad" &&
    choice !== "garlic bread" &&
    !choice.startsWith("n")
  ) {
    aReturn.push("Please reply with: fries, salad, garlic bread, or no");
    return aReturn;
  }

  if (!choice.startsWith("n")) {
    order.currentItem.side = choice;
    aReturn.push(`${choice} added to your order.`);
  } else {
    aReturn.push("No side added.");
  }

  currentState = upsellDrink;
  aReturn.push("Would you like a drink with that?");
  aReturn.push("Reply with: soda, iced tea, water, or no");

  return aReturn;
}

function upsellDrink(sInput) {
  let aReturn = [];
  let choice = normalizeInput(sInput);

  if (
    choice !== "soda" &&
    choice !== "iced tea" &&
    choice !== "water" &&
    !choice.startsWith("n")
  ) {
    aReturn.push("Please reply with: soda, iced tea, water, or no");
    return aReturn;
  }

  if (!choice.startsWith("n")) {
    order.currentItem.drink = choice;
    aReturn.push(`${choice} added.`);
  } else {
    aReturn.push("No drink added.");
  }

  addItemToOrder();
  currentState = addAnotherItem;

  aReturn.push(`You currently have ${order.items.length} item(s) in your order.`);
  aReturn.push("Would you like to add another menu item?");
  aReturn.push("Reply with: yes or no");

  return aReturn;
}

function addAnotherItem(sInput) {
  let aReturn = [];
  let choice = normalizeInput(sInput);

  if (choice.startsWith("y")) {
    currentState = choosingMain;
    aReturn.push("Awesome — let's add another item.");
    aReturn.push("Reply with: burger, pizza, tacos, or pasta");
    return aReturn;
  }

  if (choice.startsWith("n")) {
    currentState = checkout;
    aReturn.push("Here is your order summary:");
    aReturn.push(...formatOrderSummary());
    aReturn.push("Reply with confirm to place your order.");
    return aReturn;
  }

  aReturn.push("Please reply with yes or no.");
  return aReturn;
}

function checkout(sInput) {
  let aReturn = [];
  let choice = normalizeInput(sInput);

  if (choice === "confirm") {
    currentState = welcoming;
    aReturn.push("Your order has been placed successfully!");
    aReturn.push("Your dream takeout will be ready soon.");
    aReturn.push("Text again anytime to start a new order.");
    order = resetOrder();
    return aReturn;
  }

  aReturn.push("Please reply with confirm to place your order.");
  return aReturn;
}
