const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() => {
  console.log("connection successful");
})
.catch(err => console.log(err));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

 let allChats= [
  {
  from: "neha",
  to: "priya",
  msg: "send me your exam sheets",
  created_at: new Date()
},
 {
  from: "rohit",
  to: "mohit",
  msg: "send me your notes for exams",
  created_at: new Date()
},
 {
  from: "priya",
  to: "neha",
  msg: "send me your pic",
  created_at: new Date()
}

];

Chat.insertMany(allChats);
