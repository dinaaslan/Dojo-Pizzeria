
function pizzaOven (crust, sauce, cheese, toppings){
    var pizza={};
    pizza.crust = crust;
    pizza.sauce = sauce;
    pizza.cheese = cheese;
    pizza.toppings = toppings;
    return pizza;
}

var pizza1= pizzaOven("deep dish", "traditional", ["mozzarella"], ["pepperoni", "sausage"]);
var pizza2= pizzaOven ("hand tossed", "marinara", ["mozzarella", "feta"], ["mushrooms", "olives", "onions"]);
var pizza3= pizzaOven ("hand tossed", "ranch", "American cheese", "pineapple");
var pizza4= pizzaOven("stuffed crust", "Neapolitan", "mozzarella", "mushrooms");

console.log(pizza1);
console.log(pizza2);
console.log(pizza3);
console.log(pizza4);

//random pizzas//
var crust= ["deep dish", "hand tossed", "stuffed crust", "thin crust"];
var sauce= ["tradtional", "marinara", "ranch", "Neapolitan"];
var cheese= ["mozzarella", "feta", "American cheese", "cheddar"]; 
var toppings= ["pepperoni", "sausage", "onions", "mushrooms", "olives", "pineapple"]; 
function random (arr) {
    return arr [Math.floor (Math.random() *arr.length)];
}

var randomPizzas = pizzaOven (
    random(crust), 
    random(sauce), 
    random(cheese), 
    random(toppings)
);
console.log(randomPizzas);