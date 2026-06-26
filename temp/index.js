// import crypto from "crypto";

// let message = "Hey Akanksha! Please pay him 500 INR only."

// const hash= crypto.createHmac("sha256", "mysecretepassword")
// .update(message)
// .digest("hex");

// console.log(message, hash);

// import crypto from "crypto";

// const message = "Hey Akanksha! Please pay him 500 INR only.";
// const hash = "34f87281954272aa9ec4d239c033151e185470a0ae839d4ea011bf72ae22aec8"

// const expecteddHash = crypto.createHmac("sha256","mysecretepassword").update(message).digest("hex");

// if(expecteddHash==hash){
//     console.log("Message has been legitimate!");
    
// }else{
//     console.log("Message has been tempered with!");
    
// }

// brcypt

//"a"=>"apple"
//"a"=>"apple"

//rainbow table attack

// "a"+"apple"=>"klopiu.apple"
//"a"+"ikju"=> hjhjh.ikju

//############################################ password hash
import bcrypt from "bcrypt"
// const hashedPassword = await  bcrypt.hash("12345678",12);
// console.log(hashedPassword);

// const hashedPassword = "$2b$12$GsMC/4Smq59T8CTDLP8K4OLHQYiP6azBp2Alc/VkPvogMhd0JwO3G"
// const password= "12345678"

// const correctPassword = await bcrypt.compare(password,hashedPassword);
// console.log(correctPassword);

//##################################### token
//=> vaild or not
// payload => message

import jwt from "jsonwebtoken";

// distinguishing feature= secret key
// message-payload 

//sign krna = cashier token deta h
//server => token ko verify=>payload

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzYW1vc2EiOjQsInRodW1wc3VwIjoiMjAgd2FsaSIsImlhdCI6MTc4MDU2ODgzMiwiZXhwIjoxNzgwNjU1MjMyfQ.2Yaf-RJVgL4-Nq66U75XrpCk7mMJpPV_1rhOouIhMxs

// const token = jwt.sign({samosa:4,thumpsup:"20 wali"},"secretkey",{expiresIn:"1d"});
// console.log(token);

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzYW1vc2EiOjQsInRodW1wc3VwIjoiMjAgd2FsaSIsImlhdCI6MTc4MDU2ODgzMiwiZXhwIjoxNzgwNjU1MjMyfQ.2Yaf-RJVgL4-Nq66U75XrpCk7mMJpPV_1rhOouIhMxs"
 try {
    const payload = jwt.verify(token, "secretkey");
    console.log(payload);

 } catch (error) {
    if(error.name=="JSONWebTokenError"){
        console.log("invalid token");
        
    }
    console.log(error.name);
    // secret expire
 }





