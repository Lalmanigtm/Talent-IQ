
import express from 'express';
import path from "path"

import { ENV } from "./lib/env.js";

const app = express();

const __dirname = path.resolve()
// console.log(ENV.PORT);
// console.log(ENV.DB_URL)


app.get('/', (req, res)=>{
  res.status(200).json({msg: "Success from Front end"});
}); 
app.get('/books', (req, res)=>{
  res.status(200).json({msg: "Success to the books page....."});
}); 

if(ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname,"../frontend/dist")));

  app.get("/{*any}", (req,res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}


app.listen(ENV.PORT, () => console.log("Server is running in  port :", ENV.PORT));
// here in package.json file :
//  "scripts": {
    // "dev": "node --watch server.js"      this --watch means the ditto alternative  of nodemon  (But the best method is used nodemon)
  // },