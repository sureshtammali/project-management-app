import mongoose from 'mongoose'; // Import mongoose library
import { config } from './app.config'; // Import configuration from app.config

const connectDatabase = async () => {
  // Define an asynchronous function to connect to the database
  try {
    await mongoose.connect(config.MONGO_URI); // Attempt to connect to the MongoDB database using the URI from the config
    console.log('Connected to Mongo Database'); // Log success message if connection is successful
  } catch (error) {
    console.error('Error connecting to Mongo database:', error); // Log error message with details
    throw error; // Re-throw error to be handled by caller
  }
};

export default connectDatabase; // Export the connectDatabase function as the default export

