import mongoose from 'mongoose';
import chalk from 'chalk';

const connectDB = async () => {
    mongoose.connection.on('connected', () => console.log(chalk.blue.bold('Database Connected')));
    await mongoose.connect(process.env.MONGODB_URI + '/job-portal');
}

export default connectDB;
