import {
  Table, Column, CreatedAt, UpdatedAt, Model,
  ForeignKey, BelongsTo
} from "sequelize-typescript";
import Institute from "./Institute";

@Table
class Campus extends Model {
  @Column name: string;
  @Column slug: string;

  @ForeignKey(() => Institute)
  @Column instituteId: number;

  @BelongsTo(() => Institute) institute: Institute;

  @CreatedAt createdAt!: Date;
  @UpdatedAt updatedAt!: Date;
}

export default Campus;