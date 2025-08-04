@Table
class User extends Model {
  @Column name: string;
  @Column email: string;
  @Column passwordHash: string;
  @Column profile: string;

  @ForeignKey(() => Campus)
  @Column({ allowNull: false })
  campusId!: number;

  @BelongsTo(() => Campus) campus: Campus;

  @CreatedAt createdAt!: Date;
  @UpdatedAt updatedAt!: Date;

  // 👇 Removido o @Column — campo virtual só existe na aplicação
  password?: string;

  @BeforeCreate
  static async hashPassword(user: User) {
    if (user.password) {
      user.passwordHash = await bcrypt.hash(user.password, 10);
    }
  }

  async checkPassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.passwordHash);
  }
}
