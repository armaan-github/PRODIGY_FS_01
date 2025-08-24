const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

// Load env vars
dotenv.config();

// Connect to database
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    try {
      console.log('MongoDB Connected');
      
      // Replace with the email of the user you want to make admin
      const email = 'armanramdul824@gmail.com';
      
      // Update user role to admin
      const user = await User.findOneAndUpdate(
        { email },
        { role: 'admin' },
        { new: true }
      );
      
      if (!user) {
        console.log(`User with email ${email} not found`);
      } else {
        console.log(`User ${user.name} (${user.email}) updated to admin role`);
      }
    } catch (err) {
      console.error('Error:', err);
    } finally {
      mongoose.disconnect();
      console.log('MongoDB Disconnected');
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
  });
