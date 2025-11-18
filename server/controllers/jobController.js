import Job from "../models/Job.js"

// Get all jobs
export const getJobs = async(req,resp)=>{
   
   try{
      const jobs = await Job.find({visible:true})
      .populate({path:'companyId',select:'-password'})
      resp.json({success:true,jobs})
   }catch(error){
      resp.json({sucess:false,message:error.message})
   }
}

// Get a single job by id
export const getJobById = async(req,resp) =>{
   try{
     const {id} = req.params
     const job = await Job.findById(id)
     .populate({
      path:'companyid',
      select:'-password'
     })
     if(!job){
      return resp.json({
         success:false,
         message:'Job not found'
      })
     }
     resp.json({
        success:true,
        job
     })
   }catch(error){
      resp.json({sucess:false,message:error.message})
   }
}