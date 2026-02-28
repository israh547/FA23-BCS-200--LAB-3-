
// Lab 03 MongoDB + Mongoose

const mongoose = require('mongoose');


// Activity 1: Connection
mongoose.connect('mongodb://127.0.0.1:27017/labDB')
.then(()=> console.log("Connected to MongoDB successfully!"))
.catch(err=> console.log("Connection failed:", err));



// Activity 2: Schema + Model
const studentSchema = new mongoose.Schema({
    name:String,
    age:Number,
    grade:String
});

const Student = mongoose.model('Student', studentSchema);

const newStudent = new Student({
    name:'John Doe',
    age:20,
    grade:'A'
});

newStudent.save()
.then(()=> console.log('Student saved!'))
.catch(err=> console.log('Error:', err));



// Activity 3: CRUD Operations

// Insert many
const students = [
 { name:'Alice', age:21, grade:'B'},
 { name:'Bob', age:22, grade:'A'},
 { name:'Charlie', age:23, grade:'C'}
];

Student.insertMany(students)
.then(()=> console.log('Students inserted!'))
.catch(err=> console.log('Error:', err));


// Read
Student.find()
.then(students=> console.log('All Students:', students))
.catch(err=> console.log('Error:', err));


// Update
Student.updateOne({name:'Alice'}, {$set:{grade:'A+'}})
.then(()=> console.log('Student updated!'))
.catch(err=> console.log('Error:', err));


// Delete (Replace ID)
Student.findByIdAndDelete('PASTE_ID_HERE')
.then(()=> console.log('Student deleted!'))
.catch(err=> console.log('Error:', err));

// Activity 4: Validations
const validatedSchema = new mongoose.Schema({
 name:{type:String, required:true},
 age:{type:Number, required:true, min:18, max:60},
 grade:{type:String, required:true}
});

const ValidStudent = mongoose.model('ValidStudent', validatedSchema);

const invalidStudent = new ValidStudent({
 name:'',
 age:16,
 grade:'A'
});

invalidStudent.save()
.then(()=> console.log('Student saved!'))
.catch(err=> console.log('Validation Error:', err.message));


// Activity 5: Relationships
// Course schema
const courseSchema = new mongoose.Schema({
 name:String,
 duration:String
});

const Course = mongoose.model('Course', courseSchema);

// Student reference schema
const refStudentSchema = new mongoose.Schema({
 name:String,
 age:Number,
 grade:String,
 enrolledCourse:{type:mongoose.Schema.Types.ObjectId, ref:'Course'}
});

const RefStudent = mongoose.model('RefStudent', refStudentSchema);


// Create course + student
const newCourse = new Course({name:'Mathematics', duration:'6 months'});

newCourse.save()
.then(course=>{
    const stu = new RefStudent({
        name:'John Doe',
        age:20,
        grade:'A',
        enrolledCourse:course._id
    });
    return stu.save();
})
.then(data=> console.log("Student with course:", data))
.catch(err=> console.log("Error:", err));


// Populate
RefStudent.findOne({name:'John Doe'})
.populate('enrolledCourse')
.then(student=> console.log('Populated:', student))
.catch(err=> console.log('Error:', err));



// Activity 6: Query Helpers
// Grade A
Student.find({grade:'A'})
.then(data=> console.log('Grade A Students:', data))
.catch(err=> console.log(err));

// Sort desc age
Student.find().sort({age:-1})
.then(data=> console.log('Sorted Age:', data))
.catch(err=> console.log(err));

// Limit 3
Student.find().limit(3)
.then(data=> console.log('Limit 3:', data))
.catch(err=> console.log(err));



// Graded Task: Product CRUD
const productSchema = new mongoose.Schema({
 name:String,
 price:Number,
 category:String,
 inStock:Boolean
});

const Product = mongoose.model('Product', productSchema);


// Create
async function createProduct(){
 const p = new Product({name:"Laptop", price:1000, category:"electronics", inStock:true});
 await p.save();
 console.log("Product Added");
}

// Read
async function readProducts(){
 console.log(await Product.find());
}

// Update
async function updateProduct(){
 await Product.updateOne({name:"Laptop"}, {$set:{price:1200, category:"tech"}});
 console.log("Product Updated");
}

// Delete
async function deleteProduct(){
 await Product.deleteOne({name:"Laptop"});
 console.log("Product Deleted");
}

// Find by category
async function findByCategory(cat){
 console.log(await Product.find({category:cat}));
}


// Run graded task
(async()=>{
 await createProduct();
 await readProducts();
 await updateProduct();
 await readProducts();
 await findByCategory("tech");
 await deleteProduct();
})();
