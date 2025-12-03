/* const person = {  
    name: "Santhiya",  
    age: 25,  
    city: "Chennai"  
};  

for (let key in person) {  
    console.log(key, person[key]);  
} */

/* const fruits = ["apple", "banana", "cherry"]; */

/* for (let index in fruits) {
    console.log(index, fruits[index]);
} */

/* for (let fruit of fruits) {
    console.log(fruit);
} */

/* const text = "Hello";

for (let char of text) {
  console.log(char);
} */

/* fruits.forEach(fruit => console.log(fruit)); */


/* fruits.forEach((fruit, index) => {
  console.log(index, fruit);
}); */


/* setTimeout(() => {
  console.log("I am a callback!");
  
}, 5000);  // 2000 ms = 2 seconds */


setTimeout(() => {
  console.log("1️⃣ Made tea");

  setTimeout(() => {
    console.log("2️⃣ Toasted bread");

    setTimeout(() => {
      console.log("3️⃣ Fried egg");

      setTimeout(() => {
        console.log("4️⃣ Served breakfast");
      }, 1000);

    }, 1000);

  }, 1000);

}, 1000);



let iceCreamPromise = new Promise((resolve, reject) => {
  let iceCreamReady = true; // change to false to test rejection

  if (iceCreamReady) {
    resolve("🍦 Ice cream is ready!");
  } else {
    reject("😢 No ice cream today.");
  }
});

iceCreamPromise
  .then((message) => {
    console.log("Yay! " + message);
  })
  .catch((error) => {
    console.log("Oops! " + error);
  });




  let iceCreamPromise = new Promise((resolve, reject) => {
  let iceCreamReady = true;

  if (iceCreamReady) {
    resolve("🍦 Ice cream is ready!");
  } else {
    reject("😢 No ice cream today.");
  }
});

iceCreamPromise
  .then((message) => {
    console.log("Step 1: " + message);
    return "👉 Put ice cream in a bowl";  // pass to next then
  })
  .then((nextStep) => {
    console.log("Step 2: " + nextStep);
    return "👉 Add chocolate syrup";     // pass to next then
  })
  .then((nextStep) => {
    console.log("Step 3: " + nextStep);
    return "👉 Add sprinkles";           // pass to next then
  })
  .then((finalStep) => {
    console.log("Step 4: " + finalStep);
    console.log("✅ Ice cream is served!");
  })
  .catch((error) => {
    console.log("Oops! " + error);
  });




  // 1️⃣ Create promise
let iceCreamPromise = new Promise((resolve, reject) => {
  let iceCreamReady = true; // change to false to test rejection

  if (iceCreamReady) {
    resolve("🍦 Ice cream is ready!");
  } else {
    reject("😢 No ice cream today.");
  }
});

// 2️⃣ Define async function
async function getIceCream() {
  try {
    let message = await iceCreamPromise; // waits for resolve/reject
    console.log("Yay! " + message);
  } catch (error) {
    console.log("Oops! " + error);
  }
}

// 3️⃣ Call the function
getIceCream();



// Simulated async tasks
function doTask1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Task 1 done");
      resolve();
    }, 1000); // 1 second
  });
}

function doTask2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Task 2 done");
      resolve();
    }, 1500); // 1.5 seconds
  });
}

function doTask3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Task 3 done");
      resolve();
    }, 500); // 0.5 seconds
  });
}

// Async function to run tasks in order
async function runTasks() {
  await doTask1();
  await doTask2();
  await doTask3();
  console.log("🎉 All done!");
}

// Call the async function
runTasks();








