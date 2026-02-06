// 
import express from 'express';
import { ENV } from "./lib/env.js";

const app = express();
console.log(ENV.PORT);
console.log(ENV.DB_URL)


app.get('/health', (req, res)=>{
  res.status(200).json({msg: "Success from Front end"});
}); 
app.listen(ENV.PORT, () => console.log("Server is running in  port :", ENV.PORT));
// here in package.json file :
//  "scripts": {
    // "dev": "node --watch server.js"      this --watch means the ditto alternative  of nodemon  (But the best method is used nodemon)
  // },