
const express =  require('express');
const app = express();

app.use("/",(req, res)=>{
   res.send('i am dashboard url /')
})

app.use("/home",(req, res)=>{
    res.send('i am from home url');
})

app.use("/test",(req, res)=>{
    res.send('i am test url');
})

app.listen(7777,()=>{
    console.log('server is listening at port 7777 ');
})