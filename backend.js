const express = require('express');
const bodyParser = require('body-parser');
const fs= require('fs');
const app = express()
const cors = require('cors');
const port = 3000
const path = require('path');
app.use(bodyParser.json());
app.use(cors());
const pt='C:\\Users\\shasa\\Downloads\\har har maha dev\\Week 3\\Week 3\\backend todo\\test1.json';

app.get('/todo', (req, res) => {
    fs.readFile(pt, 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  var parsedata = JSON.parse(data);
  console.log(parsedata);
  res.send(parsedata);
});
})





app.post('/todo',(req,res)=>{
    var newobj={};
    fs.readFile(pt, 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  var parsedata = JSON.parse(data);
  parsedata.push({
    sno:Math.floor(Math.random()*1000),
    name:req.body.name,
    rollnumber:req.body.rollnumber
  });
  fs.writeFile(pt, JSON.stringify(parsedata), 'utf8', (err) => {
  if (err) {
    console.error('Error writing file:', err);
    return;
  }
  console.log('File written successfully!');
});
  res.json(parsedata);
});
})

function findindex(arr,id){
    for(var i=0;i<arr.length;i++){
        if(arr[i].sno===id){
            return i;
        }
    }
    return -1;
}

function remove(arr,i){
    var ans=[];
    for(var x=0;x<arr.length;x++){
        if(x!=i){
            ans.push(arr[x]);
        }
    }
    return ans;
}



app.delete('/todo/:id',(req,res)=>{
    var id=req.params.id;
    fs.readFile(pt, 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  var parsedata = JSON.parse(data);
   const index=findindex(parsedata,parseInt(id));
   var mainobj=remove(parsedata,index);
     fs.writeFile(pt, JSON.stringify(mainobj), 'utf8', (err) => {
  if (err) {
    console.error('Error writing file:', err);
    return;
  }
  console.log('File written successfully!');
  res.json({ message: 'Deleted successfully', data: mainobj });
});
});
})





// app.get("/todo", (res,req)=>{
//   const dataPath = p.join(__dirname, 'test1.json');
//   res.sendFile(dataPath);

// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
