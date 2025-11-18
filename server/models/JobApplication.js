import mongoose from 'mongoose';
const JobApllicationSchema = new mongoose.Schema({
    userId: {type : String, ref:'User', require:true},
    companyId: {type : mongoose.Schema.Types.ObjectId, ref:'company', require:true},
    jobId: {type :mongoose.Schema.Types.ObjectId, ref:'Job', require:true},
    status:{type:String,default:'Pending'},
    date: {tyep:Number,required:true}
})

const JobApplication = mongoose.model('JobApplication', JobApllicationSchema);
export default JobApplication