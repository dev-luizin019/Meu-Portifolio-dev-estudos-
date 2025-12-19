import { HttpError } from "../../errors/HttpError";
import { decodedToken } from "../../midlewares/auth.midleware";
import { User, UserData } from "./user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const userService = {
  save: async (data: UserData) => {
    try {
      if (!(await existsEmail(data.email))) {
        throw new HttpError(400, "Email ja cadastrado!");
      }
      if (!data.status) {
        data.status = "ONLINE";
      }
      const salt = 10;
      data.password = await bcrypt.hash(data.password, salt);

      const user = new User(data);
      const newUser = await user.save();
      console.log(user, data, newUser);
      return newUser;
    } catch (error) {
      console.log(error);
      throw new HttpError(500, `${error}`);
    }
  },
  getById: async (id: number) => {
    if (!Number(id)) {
      throw new HttpError(400, "Id não informado");
    }
    if (!(await existsUser(id))) {
      throw new HttpError(404, "Usuário não encontrado");
    }
    const user = await User.getById(id);
    return user;
  },
  update: async (id: number, data: UserData) => {
    if (!Number(id)) {
      throw new HttpError(400, "Id não informado");
    }
    if (!(await existsUser(id))) {
      throw new HttpError(404, "Usuário não encontrado");
    }
    if (data.email) {
      if (!(await existsEmail(data.email))) {
        throw new HttpError(400, "Email ja cadastrado!");
      }
    }

    if (data.status) {
      if (!data.status) {
        data.status = "ONLINE";
      }
    }
    if (data.password) {
      const salt = 10;
      data.password = await bcrypt.hash(data.password, salt);
    }

    const updateUser = await User.update(id, data);
    return updateUser;
  },
  delete: async (id: number) => {
    if (!(await existsUser(id))) {
      throw new HttpError(404, "Usuário não encontrado");
    }
    const del = await User.softDelelte(id);
    return del;
  },
  login: async (email: string, password: string) => {
    const user = await User.loginEmail(email);
    if (!user) {
      throw new HttpError(404, "Usuário não encontrado");
    }
    const compare = bcrypt.compareSync(password, user.password);
    if (!compare) {
      throw new HttpError(404, "Senha está incorreta");
    }
     if(user.status === "BANNED"){
      throw new HttpError(400, `Conta com BAN momentaneo`);
    }
    const payload: decodedToken = {
      id: user.id,
      status: user.status,
      role: user.role
    };
    const secretKey = process.env.JWT_SECRET_KEY;
    if (!secretKey) {
      throw new HttpError(404, `Invalid "secretKey"!`);
    }
    const token = jwt.sign(payload, secretKey, {
      expiresIn: "1h",
    });
    return token;
  }, getAll: async()=>{
    const users = await User.getAll()
    if(!users){
      throw new HttpError(404, `Ainda não há usuarios cadastrados`);
    }
    return users
  },
  logout: async () => {},
  welcome: async () => {},
 
};
async function existsEmail(email: string) {
  const checkEmail = await User.checkEmail(email);
  if (checkEmail) {
    return false;
  }
  return true;
}
async function existsUser(id: number) {
  const checkUser = await User.getById(id);
  if (!checkUser) {
    return false;
  }
  return true;
}
