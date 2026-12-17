import mongoose from "mongoose";

// _id is left to Mongoose (auto-generated ObjectId); declaring it without a default breaks save()
const UserAdminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minLength: 6 },
})
// UserAdminSchema.pre('save', async function (next) {
//     const salt = await bcrypt.genSalt();
//     this.password = await bcrypt.hash(this.password, salt)
//     next();
// })
const User = mongoose.model('user', UserAdminSchema);

export default User; 