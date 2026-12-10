const http = require('http')

const express=require('express')
const app=express()
arr=[{name:'John',age:20},{name:'Jane',age:22},{name:'Bob',age:19}]

app.get('/',(req,res)=>{
    res.send('Hello from Express')
})
app.use(express.json())
app.get('/students/:name',(req,res)=>{
    let found= arr.find(s=>s.name===req.params.name)
    if (found){
        res.status(200).write(JSON.stringify(found))
        res.end()
    }
    else{
        res.status(404).write('student not found')
        res.end()
    }
})
app.put('/students/:name',(req,res)=>{
    let found= arr.find(s=>s.name===req.params.name)
    if (found){
        found.age=req.body.age
        res.status(200).write('student updated')
        res.end()
    }   
    else{
        arr.push({name:req.params.name,age:req.body.age})
        res.status(201).write('student created')
        res.end()
    }
})
app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})