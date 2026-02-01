import { model, models, Schema } from "mongoose";

const expenseSchema = new Schema({
    userId:{type: Schema.Types.ObjectId, required:true, ref: 'User'} ,
    title:{type: String, required:true, trim: true},
    amount:{type: Number, required:true, min:0},
    category:{type:String, required:true},
    date:{type: Date, default: Date.now},
    isRecurring:{type: Boolean, default: false}
}, {timestamps: true})

const Expense = models.Expense || model("Expense", expenseSchema);

export default Expense;