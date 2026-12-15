// ARRAYS, DATA-OBJECTS & VARIABLES
let imagesPet = []; // necessary for pet states
let itemsShop = []; // necessary for shop items
let width = 100; // necessary for stat bars
let shopVisible  = false; // necessary for shop loop
let timeElapsed = 0; // necessary for time calculation
let money = 0; // necessary for money gain and shop loop, BUG-DS
let aabb = [500, 40, 50, 50,];
const maxStats = 100; // cap for stat bars
let itemCounter = [0, 0, 0, 0];

let stats = {
  health: maxStats,       // stats
  energy: maxStats,       // stats
  happiness: maxStats,    // stats
  hunger: maxStats        // stats
};

let decreases = { // sets the amount by which stats decrease with the passage of time
  health: 1,
  energy: 0.5,
  happiness: 1.5,
  hunger: 1,
}





function setup() {
  createCanvas(800, 600);

  background("gray")

  let shopButton = createButton("Shop"); // shop button, opens up the shop when clicked
  shopButton.position(700, 20);
  shopButton.mousePressed(shop);
  shopButton.style("background-color", "gold");

  frameRate(30);

  stats = getItem("stats"); // local storage
}





function draw() {
  background(220);

  image(imagesPet[0], 300, 200, 100, 100); // shows the image of the pet (alive)
  push();
  textSize(24);
  text("Keep Jabba Alive Challenge", 150, 40); // name of the game
  pop();

  timeElapsed += deltaTime; // time calculation
  if (timeElapsed >= 10000 && stats[key] != 0) { // time calculation and code triggering based on any of the stat bars hitting 0
    money += 10; // money gain, BUG-DS
    timeElapsed = 0; // resetting time calculation
  }

  updateStats(); // runs the codes having to do with the stat bars creation, stat decaying, and the stat increment per mouse click

  if (shopVisible) { // shop
    rect(500, 40, 50, 50);
    rect(560, 40, 50, 50);
    rect(620, 40, 50, 50);
    rect(680, 40, 50, 50);
    image(itemsShop[0], 500, 40, 50, 50); // item 1: soap
    image(itemsShop[1], 560, 40, 50, 50); // item 2: dawgbone
    image(itemsShop[2], 620, 40, 50, 50); // item 3: twinkle, the little star
    image(itemsShop[3], 680, 40, 50, 50); // item 4: han solo stone

    // AABB CHECKS

    if ( // soap, item 1
      mouseX > aabb[0] && mouseX < aabb[0] + aabb[2] &&
      mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]
       ) {
        push();
        textSize(24);
        rect(600, 100, 200, 300);
        text("Soap", 675, 150);
        pop();

        push()
        textSize(16);
        text("Cleans Jabba, but", 625, 200);
        text("Jabba dislikes showers", 625, 225);
        pop();

        push();
        textSize(24);
        text("Price: 20 Gold", 625, 300);
        pop();

        if (mouseButton == LEFT && money >= 20) {
          itemCounter[0] + 1;
          money - 20;
        }
    }
  
    if ( // dawgbone, item 2
      mouseX > aabb[0] + 60 && mouseX < aabb[0] + 60 + aabb[2] && // we increase the boundary box specifications by 60 each new 
      mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]              // time, because that is the distance between each one of our
       ) {                                                        // portrayed shop items
        push();
        textSize(24);                                 
        rect(600, 100, 200, 300);
        text("Dawgbone", 650, 150);
        pop();

        push()
        textSize(16);
        text("Jabba loves playing", 625, 200);
        text("with the Dawgbone,", 625, 225);
        text("but he gets tired once", 625, 250);
        text("he does", 625, 275);
        pop();

        push();
        textSize(24);
        text("price: 40 gold", 625, 325);
        pop();
    }

    if ( // twinkle, the little star, item 3
      mouseX > aabb[0] + 120 && mouseX < aabb[0] + 120 + aabb[2] &&
      mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]
       ) {
        push();
        textSize(24);
        rect(600, 100, 200, 300);
        text("Twinkle,", 660, 150);
        text("The Little Star", 625, 175)
        pop();

        push()
        textSize(16);
        text("Twinkle helps Jabba", 625, 200);
        text("fall asleep, but Jabba", 625, 225);
        text("gets hungry once he", 625, 250);
        text("does", 625, 275);
        pop();

        push();
        textSize(24);
        text("Price: 80 Gold", 625, 325);
        pop();
    }

    if ( // han solo stone, item 4
      mouseX > aabb[0] + 180 && mouseX < aabb[0] + 180 + aabb[2] &&
      mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]
       ) {
        push();
        textSize(24);
        rect(600, 100, 200, 300);
        text("Han Solo", 650, 150);
        text("Stone", 665, 175);
        pop();

        push()
        textSize(16);
        text("???", 625, 200);
        pop();

        push();
        textSize(24);
        text("Price: 1000", 625, 300);
        text("gold", 625, 325);
        pop();
    }
  }

  push();
  textSize(24);
  text("Items:", 20, 380); // shows items on the item bar
  text("Money:" + money, 120, 380); // shows amount of money, BUG-DS
  fill("gold");
  rect(0, 400, 800, 200); // item bar (bottom of the screen)
  pop();

  push();
  textSize(24);
  image(itemsShop[0], 150, 500, 50, 50);
  image(itemsShop[1], 300, 500, 50, 50);
  image(itemsShop[2], 450, 500, 50, 50);
  image(itemsShop[3], 600, 500, 50, 50);
  text(itemCounter[0] + "x", 220, 530); // shows the ammount of item 1 you have
  text("0x", 370, 530); // shows the ammount of item 2 you have
  text("0x", 520, 530); // shows the ammount of item 3 you have
  text("0x", 670, 530); // shows the ammount of item 4 you have
  pop();

  saveStats(); // local storage

  // testbox for aabb checks = success
  // if (                         // if the mouse hovers over the boundary box specified below...
  //   mouseX > aabb[0] && mouseX < aabb[0] + aabb[2] && // specifications for the boundary box
  //   mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]    // specifications for hte boundary box
  //    ) {
  //     a // do this...
  // } else {                     // if not...
  //   z // do this instead
  // }
}





// FUNCTIONS
function mousePressed() {
  if (mouseButton == LEFT) {
    for (let i = 0; i < Object.keys(stats).length; i++) { // increases stats by 5 per mouse click, used to keep the pet alive
      let key = Object.keys(stats)[i];
      stats[key] += 5;
      if (stats[key] > maxStats) {
        stats[key] = maxStats; // makes it so that stats cannot exceed the 100/100 stat cap
      }
    }

    // clickCount = clickCount + 1;
  }
}

function updateStats() {
  for (let i = 0; i < Object.keys(stats).length; i++) {
    let key = Object.keys(stats)[i];
    stats[key] -= decreases[key] * deltaTime / 1000; // decreases stats with the passage of time, "key" refers to the entire list of elements within the data object of stats
    if (stats[key] < 0) {
      stats[key] = 0;
    }
    push();
    rect(20, 20 + (30 * i), 100, 20); // bars being given colours based on position within the data object
      if (i == 0){
        fill("red");
      }
      else if (i == 1){
        fill("gold");
      }
      else if (i == 2) {
        fill("green")
      }
      else if (i == 3){
        fill("blue");
      }
    rect(20, 20 + (30 * i), 100 * (stats[key] / maxStats), 20); // stat bars being made out of rectangles to represent 100/100 stats
    pop();

    if (stats[key] == 0) {
      text("Jabba is dead bro...", 300, 175); // shows death message
      image(imagesPet[1], 300, 200, 100, 100); // shows deathscreen
    }
  }
}

function preload() { // necessary for pet state images
  // pet states
  imagesPet[0] = loadImage("essentials/assets/fotos/img/pet.png"); // Pet is alive
  imagesPet[1] = loadImage("essentials/assets/fotos/img/petDead.png"); // pet is dead
  imagesPet[3] = loadImage("essentials/assets/fotos/img/petSleep.png"); // pet is asleep

  // Shop Items
  itemsShop[0] = loadImage("essentials/assets/fotos/img/shopItems/shopItemOneSoap.png"); // item 1, cleans pet
  itemsShop[1] = loadImage("essentials/assets/fotos/img/shopItems/shopItemTwoDawgbone.png"); // item 2, plays games with pet
  itemsShop[2] = loadImage("essentials/assets/fotos/img/shopItems/shopItemThreeTwinkleTheLittleStar.png") // item 3, makes pet fall asleep
  itemsShop[3] = loadImage("essentials/assets/fotos/img/shopItems/ShopItemFourHanSoloStone.png") // item 4, makes pet immune to hunger
}

function shop() { // shop function, necessary for the shop button
   if (shopVisible == true) {
    shopVisible = false;
   } else {
    shopVisible = true;
   }

  //  } else if (mouse hovers over a shop item && clicks) {
  //    purchase the shop item (shop item counter +1)
  //  }
  //
  //  if (shop item counter +1) {
  //    inform the texts in draw so that they update and become, for instance, "1x" or "27x"
  //  }
}

function saveStats() { // local storage
  storeItem("stats", stats);
}



// BUGFIXING
// MONEY IS GIVEN IF EVEN ONE BAR IS FILLED, I WANT IT TO STOP BASED ON DEATH SCREEN = BUG-DS
// SHOP BUTTON  TRIGGERS FEEDING PET CODE = BUG-SPF-1
// CLICKS DON'T ALWAYS REGISTER = BUG-CR-1 // FIXED



// BRAINSTORMING
// I WANT TO EXTEND THE LOCAL STORAGE TO ITEM COUNTS AT THE ITEM BAR

// I WANT TO MAKE IT SO THAT HOVERING OVER SHOP ITEMS SHOWS THEIR DESCRIPTION:
// STEP 1: I CAN BUTTONIZE MY RECTANGLES WITH AABB CHECKS
// STEP 2: BASED ON MOUSE INPUT, I CAN INCREASE THE STATS IN AN ARRAY/DATA OBJECT CALLED "shopItemCounter"
// STEP 3: I CAN THEN UPDATE THE STATS WITHIN THE ITEM BAR AT THE BOTTOM OF THE SCREEN

// I WANT TO GIVE HUNGER IMMUNITY IF JABBA EATS HAN SOLO STONE, HAN SOLO STONE IS A SHOP ITEM THAT IS BOUGHT WITH 1000 GOLD

// SETUP
// getItem and storeItem
// if (getItem("honger") == null) {
// honger = 100
// } else{
// honger = getItem("honger");
// honger 100;
// }

// DRAW
// storeItem("honger", honger);



// testbox for aabb checks = success
  // if (                         // if the mouse hovers over the boundary box specified below...
  //   mouseX > aabb[0] && mouseX < aabb[0] + aabb[2] && // specifications for the boundary box
  //   mouseY > aabb[1] && mouseY < aabb[1] + aabb[3]    // specifications for hte boundary box
  //    ) {
  //     a // do this...
  // } else {                     // if not...
  //   z // do this instead
  // }
