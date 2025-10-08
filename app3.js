const express=require('express');
const bodyParser=require('body-parser');
const db=require('./db');
const app=express();
app.use(bodyParser.json());

app.post('/users',async(req,res)=>{
    const {name,email}=req.body;
    try{
        const[result]=await db.execute('insert into users(name,email)values(?,?)',[name,email]);
        res.status(201).json({id:result.insertId,name,email});
    }catch(err){
        res.status(500).json({error: err.message});
    }
});

app.get('/users',async(req,res)=>{
    try{
        const[rows]=await db.execute("select * from users");
        res.json(rows);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});
app.listen(3000,()=>{
    console.log('server running on http://localhost:3000');
});