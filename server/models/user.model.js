import mongoose from "mongoose"
const userschema=new mongoose.Schema({
 name:{
    type:String,
    required:true
 },
 email:{
    type:String,
    required:true,
    unique:true
 },
 avatar:{
    type:String,
   //  required:true
 },
 credits:{
    type:Number,
    default:100,
    min:0
 },
 plan:{
    type:String,
    enum:["free","pro","enterprise"],
    default:"free"
 }

},{timestamps:true})

const User=mongoose.model("User",userschema)
export default User