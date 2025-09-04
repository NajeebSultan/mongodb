const mongoose = require('mongoose');

main()
  .then(()=> {
    console.log("connection sucessful");
  })
  .catch((err) => console.log(err));

async function main() {
 await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    age: Number,
   });

   const User = mongoose.model("User", userSchema);

   User.find({age: {$gt:40}})
   .then((res) => {
    console.log(res);
   })
   .catch((err) => {
    console.log(err);
   });

  //  const user1 = new User(
  //   {
  //     name: "Adam",
  //     email:"adam@yahoo.com",
  //     age: 48,
  //   }
  //  );
  //  user1.save();

  // User.insertMany([
  //   {name: "Tony" , email:"tony@gmail.com", age: 50},
  //   {name: "peter" , email:"peter@gmail.com", age: 30},
  //   {name: "bruce" , email:"bruce@gmail.com", age: 47},
  // ]).then((res) => {
  //   console.log(res);
  // });