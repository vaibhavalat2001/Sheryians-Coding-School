import mongoose, { Mongoose, Schema } from "mongoose";
export const notesSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
}, { timestamps: true });
const notesModel = mongoose.model("Notes", notesSchema);
export default notesModel;
//# sourceMappingURL=notes.model.js.map