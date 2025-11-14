const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

const isAdult = () => {
const age = Number(prompt("Enter your age"));
if(age >= 18){
    console.log("adult");
}else {
    console.log("minor");
}
};

//isAdult();

// Ask multiple questions step-by-step
readline.question("Enter your name: ", (name) => {   //(prompt, callback)
  readline.question("Enter your age: ", (ageInput) => {
    const age = Number(ageInput);

    // Validate input
    if (isNaN(age)) {
      console.log("⚠️ Please enter a valid number for age.");
    } else {
      const message = isAdult(age);
      console.log(`\nHello ${name}! ${message}`);
    }

    // Ask another question just for practice
    readline.question("\nWhat's your favorite color? ", (color) => {
      console.log(`Nice choice, ${name}! ${color} suits you well.`);
      readline.close(); // close the input stream when done
    });
  });
});