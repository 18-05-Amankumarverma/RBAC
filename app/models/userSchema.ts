import mongoose from "mongoose"
import type { InferSchemaType } from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "manager", "user"],
        required: true
    }
}, {
    timestamps: true
})

// Automatically infer TypeScript type from schema
export type UserType = InferSchemaType<typeof userSchema>

// Export User model
const User = mongoose.model<UserType>("User", userSchema)

export default User
