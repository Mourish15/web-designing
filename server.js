const express=require('express');//require is used to import a packages to a node js program.
const app=express();//app is a express application object used to define routes and start the server.
app.use(express.urlencoded({
    extended:true
 
    
}));
app.use(express.json());
app.get('/',function(req,res){
    res.sendFile(__dirname+"/index.html");
    

});
app.post('/view',function(req,res){
    
    
    var name =req.body.name;
    var roll=req.body.roll;
    var department=req.body.department;
    res.send("<h1>"+name+"</h1>"+"<h1>"+roll+"</h1>"+"<h1>"+department+"</h1>");

});
app.listen(3000,function(){
    console.log("servr is running");
})
