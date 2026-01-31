import mongoose from 'mongoose'

const vocabularySechme = mongoose.schema({
    englishtword:{
        type:String,
        required:true
    },
    hindiword:{
        type:String,
        required:true
    }
})

const Vocabulary = mongoose.models("Vocabulary" , vocabularySechme)

export default Vocabulary