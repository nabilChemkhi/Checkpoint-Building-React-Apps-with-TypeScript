// Import React and types for functional components
import React from "react";

// Step 1: Define a type for props with 'name' as a string
interface GreetingProps {
  name: string;
}

// Step 2: Use the defined props type for the functional component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: Return JSX that uses the strongly typed 'name' prop
  return <div>Hello, {name}!</div>;
};

// Step 4: Export the component as default
export default Greeting;
