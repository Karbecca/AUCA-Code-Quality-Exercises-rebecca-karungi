// Function to greet a user by name

const greet = (name = "") => `Hello${name ? `, ${name}` : ""}!`;
