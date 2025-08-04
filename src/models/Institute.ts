import {
  Table, Column, CreatedAt, UpdatedAt, Model, HasMany
} from "sequelize-typescript";
import Campus from "./Campus";

@Table
class Institute extends Model {
  @Column name: string;
  @Column slug: string;

  @HasMany(() => Campus) campuses: Campus[];

  @CreatedAt createdAt!: Date;
  @UpdatedAt updatedAt!: Date;
}

export default Institute;