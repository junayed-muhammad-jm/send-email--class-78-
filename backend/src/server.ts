import mongoose, { connect } from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server;

const bootstrap = async () => {
  
 

  mongoose.connect(envVars.BD_URI)
  console.log("DB connected");
  

  server = app.listen(envVars.PORT, () => {
    console.log(`Example app listening on port ${envVars.PORT}`);
  });
};

bootstrap();
