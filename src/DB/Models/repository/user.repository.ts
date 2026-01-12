import { Model, HydratedDocument } from "mongoose";
import { IUser } from "../user.model";
import { DatabaseRepository } from "./database.repository";
import { BadRequestException } from "../../../Utils/response/error.response";

export class UserRepository extends DatabaseRepository<IUser> {
  constructor(
    protected override readonly model: Model<HydratedDocument<IUser>>
  ) {
    super(model);
  }

  async createUser({
    data,
    options,
  }: {
    data: Partial<IUser>[];
    options?: any;
  }): Promise<HydratedDocument<IUser>> {
    const [user]: any = await this.create({ data, options });

    if (!user) {
      throw new BadRequestException("User creation failed");
    }

    return user;
  }
}
