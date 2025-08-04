"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
let User = class User extends Model {
    static async hashPassword(user) {
        if (user.password) {
            user.passwordHash = await bcrypt.hash(user.password, 10);
        }
    }
    async checkPassword(password) {
        return bcrypt.compare(password, this.passwordHash);
    }
};
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "passwordHash", void 0);
__decorate([
    Column,
    __metadata("design:type", String)
], User.prototype, "profile", void 0);
__decorate([
    ForeignKey(() => Campus),
    Column({ allowNull: false }),
    __metadata("design:type", Number)
], User.prototype, "campusId", void 0);
__decorate([
    BelongsTo(() => Campus),
    __metadata("design:type", typeof (_a = typeof Campus !== "undefined" && Campus) === "function" ? _a : Object)
], User.prototype, "campus", void 0);
__decorate([
    CreatedAt,
    __metadata("design:type", Date)
], User.prototype, "createdAt", void 0);
__decorate([
    UpdatedAt,
    __metadata("design:type", Date)
], User.prototype, "updatedAt", void 0);
__decorate([
    BeforeCreate,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [User]),
    __metadata("design:returntype", Promise)
], User, "hashPassword", null);
User = __decorate([
    Table
], User);
