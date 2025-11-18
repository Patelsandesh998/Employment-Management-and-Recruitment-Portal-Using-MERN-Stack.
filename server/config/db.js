import mongoose from 'mongoose';
import chalk from 'chalk';

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log(chalk.blue.bold('✓ Database Connected'));
    });

    await mongoose.connect(process.env.MONGODB_URI, {
      tls: true,
      tlsInsecure: true   // <-- FIX TLS handshake errors on Node 24
    });

  } catch (error) {
    console.log(chalk.red.bold("✗ MongoDB Connection Error:"));
    console.log(error);
  }
};

export default connectDB;
