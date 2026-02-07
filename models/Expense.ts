import { model, models, Schema } from "mongoose";

const expenseSchema = new Schema({
    userId:{type: Schema.Types.ObjectId, required:true, ref: 'User'} ,
    title:{type: String, required:true, trim: true},
    amount:{type: Number, required:true, min:0},
    category:{type:String, required:true},
    date:{type: Date, default: Date.now}, // Actual payment date (for completed)
    dueDate:{type: Date}, // Due date (for pending/scheduled)
    status:{type: String, enum: ['completed', 'pending'], default: 'completed'},
    isRecurring:{type: Boolean, default: false},
    isPaid:{type: Boolean, default: true}, // Keep for backward compatibility
    group:{type: String, default: null, trim: true} // Group name for organizing expenses
}, {timestamps: true, strict: false})

const Expense = models.Expense || model("Expense", expenseSchema);

export default Expense;