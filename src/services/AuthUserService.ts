import User from "../models/User";
import * as jwt from "jsonwebtoken";

interface Request {
  email: string;
  password: string;
}

const AuthUserService = async ({ email, password }: Request) => {
  const user = await User.findOne({ where: { email }, include: ["campus"] });
  if (!user || !(await user.checkPassword(password))) {
    throw new Error("Credenciais inválidas");
  }

  const secret: jwt.Secret = process.env.JWT_SECRET || "secret";

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      campusId: user.campusId,
      profile: user.profile
    },
    secret,
    {
      expiresIn: "7d"
    }
  );

  return { token, user };
};

export default AuthUserService;
