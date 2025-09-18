const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(()=>console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error", err));

const studentDataSchema = new mongoose.Schema({
  studentID:{
    type:String,
    default:() => Date.now().toString(),
    unique:true

  },
  name:{
    type:String,
    required:[true, "name is required"]
  },
  age:{
    type:Number,
    required:[true, "age is required"],
    min:[1,"age must be greater than one"]
  },
  course:{
    type:String,
    required:[true, "course is required"]
  },
  year:{
    type:String,
    required:[true, "year is required"]
  },
  status:{
    type:String,
    default:"active"
  }
})
const Student = mongoose.model("Student",studentDataSchema);
app.post('/students',(req,res)=>{
  const {name,age,course,year} = req.body;
  if(!name || !age || !course || !year ){
    return res.status(400).json({message:"name, age, cousre and year required"});
  }
  const item = new Student({name,age,course,year});
  item.save()
  .then(savedItem =>{
    res.status(201).json({message:"students data added successfully",item:savedItem});
  })
  .catch(err =>{
    res.status(500).json({message:"Error adding  student data ",error:err.message})
  });
  
  });
app.get('/students',(req,res) =>{
    Student.find()
    .then(items =>{
      res.json(items);
    })
    .catch(err =>{
      res.status(500).json({message:"Error fetching items",error:err.message})
    });



});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{
  console.log(`Server running at http://localhost:${PORT}`);
});

