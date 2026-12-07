import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI || process.env.MONGODB_URL;
    if (!uri) {
      mongoose.set('bufferCommands', false);
      mongoose.set('bufferTimeoutMS', 0);
      console.warn('MONGO_URI is missing. Create backend/.env (copy from .env.example) and set a real Mongo connection string.');
      return;
    }

    if (uri.includes('username:password') || uri.includes('cluster.mongodb.net/database')) {
      mongoose.set('bufferCommands', false);
      mongoose.set('bufferTimeoutMS', 0);
      console.warn('MONGO_URI looks like a placeholder. Update backend/.env with a real Mongo connection string.');
      return;
    }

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
    await mongoose.connect(uri);
  } catch (err) {
    console.error(`Failed to connect to MongoDB: ${err.message}`);
  }
};

export default connectDB;
