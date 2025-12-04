const mongoose=require('mongoose'); 
mongoose.connect('mongodb+srv://userone:userone@cluster0.aqyujxw.mongodb.net/userDB?retryWrites=true&w=majority&appName=Cluster0').then((res)=>{
    console.log('DB connected')
}).catch((res)=>{
 console.log("DB not connected");
});