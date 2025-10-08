const express=require('express');
const app=express();
const port=3000;
app.use(express.json());
let users=[
    {id:1,name:'Alice'},
    {id:2,name:'bob'}
];
app.get('/users',(req,res)=>{
    res.json(users);
});

app.get('/users/:id',(req,res)=>{
    const user=users.find(u=>u.id===parseInt(req.params.id));
    if(!user)return res.status(404).send('user not found');
    res.json(user);
});

app.post('/users',(req,res)=>{
    const newUser={
        id:users.length+1,
        name:req.body.name
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});