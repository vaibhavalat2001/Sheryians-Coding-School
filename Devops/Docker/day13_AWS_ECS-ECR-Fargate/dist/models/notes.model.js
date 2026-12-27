import mongoose from "mongoose";
export const notesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});
const notesModel = mongoose.model("notes", notesSchema);
export default notesModel;
//# sourceMappingURL=notes.model.js.map