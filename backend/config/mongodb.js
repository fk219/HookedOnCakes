import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    console.log('Trying to connect to MongoDB');

    // Add event listeners before connecting
    mongoose.connection.on('connected', () => {
      console.log('Connected to MongoDB successfully!');
    });

    mongoose.connection.on('disconnected', () => {
      console.log('Disconnected from MongoDB');
    });

    mongoose.connection.on('error', (err) => {
      console.error(`MongoDB Connection Error: ${err.message}`);
      process.exit(1);
    });

    // Handle app termination gracefully
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close();
        console.log('MongoDB connection closed due to app termination.');
        process.exit(0);
      } catch (err) {
        console.error(`Error disconnecting MongoDB: ${err.message}`);
        process.exit(1);
      }
    });

    // Attempt to connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
  } catch (err) {
    console.error(`Failed to connect to MongoDB: ${err.message}`);
    process.exit(1);
  }
};

export default connectDB;