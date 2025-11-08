export const getEnv = (key: string, defaultValue?: string): string => {
  // Function to get environment variables
  const value = process.env[key]; // Get the value of the environment variable
  if (value === undefined || value === '') {
    // If the value is undefined or empty
    if (defaultValue !== undefined) return defaultValue; // Return the default value if provided
    throw new Error(`Environment variable ${key} is not set`); // Throw an error if no default value is provided
  }
  return value; // Return the value of the environment variable
};

