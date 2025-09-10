const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/Quantora_Data', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.log('❌ MongoDB Error:', err));

mongoose.pluralize(null);

// ============================ SCHEMAS ============================

// 🔐 Login/Register Schema
const loginSchema = new mongoose.Schema({
  UserName: {
    type: String,
    required: true,
    trim: true,
  },
  Email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address']
  },
  PassWord: {
    type: String,
    required: true,
  }
}, { timestamps: true });

const User = mongoose.model('User', loginSchema);

const S_Feedback = mongoose.Schema({
  rating:
  {
      type: String,
      required: true,
      enum: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent']
  },
  review:
  {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 500
  },
  improvement:
  {
    type: String,
    minlength: 10,
    maxlength: 500,
    required:true,
    trim:true
  },
  name:
  {
    type:String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 100
  },
  email:
  {
    type: String,
    required: true,
    trim: true,
    validate:
    {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: props => `${props.value} is not a valid email!`
    }
  },
  phone:
  {
    type: Number,
    required: true,
    min: [1000000000, 'Invalid phone number'],
    max: [9999999999, 'Invalid phone number'],
    validate:
    {
      validator: function(v) {
        return /^[0-9]{10}$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  }
})

const Feedback = mongoose.model('Feedback', S_Feedback);
app.post('/Feedback',async (req,res)=>
{
  const feedbackdata = new Feedback(req.body);
  try {
    await feedbackdata.save();
    res.status(201).json({ message: 'Feedback submitted successfully!' });
  } catch (err) {
    const errorMessages = Object.values(err.errors || {}).map(e => e.message);
    res.status(400).json({ errors: errorMessages });
  }
})  

// 📬 Contact Form Schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name must be less than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    minlength: [3, 'Subject must be at least 3 characters']
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    minlength: [5, 'Message must be at least 5 characters']
  }
}, { timestamps: true });

const Contact = mongoose.model('Contact', contactSchema);

// ============================ ROUTES ============================

// 📬 Contact Form API
app.post('/api/users/contact', async (req, res) => {
  try {
    const contactData = new Contact(req.body);
    await contactData.save();
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    const errorMessages = Object.values(err.errors || {}).map(e => e.message);
    res.status(400).json({ errors: errorMessages });
  }
});

// 🔐 Register API
app.post('/api/users/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ Email: email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const newUser = new User({
      UserName: username,
      Email: email,
      PassWord: password
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });

  } catch (err) {
    const errorMessages = Object.values(err.errors || {}).map(e => e.message);
    res.status(400).json({ errors: errorMessages });
  }
});

// 🔐 Login API
app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ Email: email });
    if (!user || user.PassWord !== password) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    res.status(200).json({ message: 'Login successful', user });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================ SERVER ============================

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
