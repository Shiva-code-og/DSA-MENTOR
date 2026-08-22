const mongoose = require('mongoose') 

const submissionSchema = new mongoose.Schema({
    userId : {type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    problemId : {type:mongoose.Schema.Types.ObjectId,ref:'Problem',required:true},
    code : {type:String,required:true},
    language : {type:String,required:true} ,
    status : {
        type : String,
        enum : ['passed','failed','error'],
        required :true
    } ,
    results : [
        {
            input : String,
            expected: String ,
            actual : String,
            passed:Boolean,
            error:String,
            status:String
        }
    ],
    aiComplexity: {
        time: String ,
        space : String,
        reasoning: String
    }
}, {timestamps:true}) 

module.exports = mongoose.model('Submission',submissionSchema)