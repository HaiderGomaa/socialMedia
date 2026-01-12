import model, { HydratedDocument, models, Types } from 'mongoose';
export enum GenderEmun{
    MALE="MALE",    
    FEMALE="FEMALE"
}
export enum UserRoleEnum{
    ADMIN="ADMIN",
    USER="USER"
}
export interface IUser {
    _id?: Types.ObjectId;
    firstName?: string;
    lastName?: string;
    email: string;
    confirmEmailOtp?: string;
    confirmAt?: Date;
    address?: string;
    phone?: string;
    password: string;
    createdAt?: Date;
    resetpasswordOtp?: string;
    gender?: GenderEmun;
    role?: UserRoleEnum;
    updatedAt?: Date;

}
const userSchema = new model.Schema<IUser>({
    firstName: { type: String, required: true ,maxlength:50,minlength:2},
    lastName: { type: String, required: true,maxlength:50,minlength:2 },
    email: { type: String, required: true, unique: true },
    confirmEmailOtp: { type: String, required: false },
    confirmAt: { type: Date, required: false },
    address: { type: String, required: false },
    phone: { type: String, required: false },
    password: { type: String, required: true },
    resetpasswordOtp: { type: String, required: false },
    gender: { type: String, enum: Object.values(GenderEmun), required: false },
    role: { type: String, enum: Object.values(UserRoleEnum), default: UserRoleEnum.USER, required: false },

},
{ timestamps: true, toJSON: { virtuals: true },toObject: { virtuals: true } }

);
userSchema.virtual('username').set(function (value: string) {
    const [firstName, lastName] = value.split(' ');
   this.set({ firstName, lastName });
}).get(function () {
    return `${this.firstName} ${this.lastName}`; 
});
const User = models.User || model.model('User', userSchema);

export default User;
export type HUserModel = HydratedDocument<IUser>;