import {
  FilterQuery,
  HydratedDocument,
  Model,
  ProjectionType,
  QueryOptions,
  PopulateOptions,
} from "mongoose";

export class DatabaseRepository<TDocument> {
  constructor(protected readonly model: Model<HydratedDocument<TDocument>>) {}
  async create({
    data,
    options,
  }: {
    data: Partial<TDocument>[];
    options?: any;
  }): Promise<HydratedDocument<TDocument>[] | undefined> {
    return await this.model.create(data as any, options);
  }

  async findOne({
    filter,
    select,
    options,
  }: {
    filter?: FilterQuery<TDocument>;
    select?: ProjectionType<TDocument> | null;
    options?: QueryOptions<TDocument> | null;
  }) {
    // return await this.model.findOne(filter).select(select || "");
    const doc = this.model.findOne(filter).select(select || "");
    if (options?.populate) {
      doc.populate(options.populate as PopulateOptions[]);
    }
    return await doc.exec();
  }

  async updateOne({
    filter,
    update,
    options,
  }: {
    filter: FilterQuery<TDocument>;
    update: Partial<TDocument>;
    options?: QueryOptions<TDocument> | null;
  }): Promise<void> {
    await this.model.updateOne(filter, update, options || {});
  }
}
