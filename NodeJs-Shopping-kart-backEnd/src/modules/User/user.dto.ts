import { HttpError } from "../../errors/HttpError";
import { UserData } from "./user.model";

export class iUserData implements UserData{
  name?: string;
  email: string;
  password: string;
  age?: number | 0;
  status?: string;
  street?: string;
  neighbor?: string;
  number?: string;
  phone?: string;

  constructor(input: any) {
    this.name = this.cleanString(input.name);
    this.email = this.obrigatory(input.email, "email");
    this.password = this.obrigatory(input.password, "password");
    this.age = this.cleanNumber(input.age);
    this.status = this.cleanString(input.status);
    this.street = this.cleanString(input.street);
    this.neighbor = this.cleanString(input.neighbor);
    this.number = this.cleanString(input.number);
    this.phone = this.phoneValidate(input.phone);
  }
  private cleanString(value: any) {
    if (typeof value !== "string") {
      return "";
    }
    const trimed = value.trim();
    if (trimed.length === 0) {
      return "";
    }
    return trimed;
  }
  private cleanNumber(value: any) {
    if (value === undefined || value === null) {
      return 0;
    }
    if (typeof value === "string" && value.trim().length === 0) {
      return 0;
    }
    if (isNaN(value)) {
      return 0;
    }
    return Number(value);
  }
  private obrigatory(value: any, name: string) {
    if (value === undefined || value === null) {
      throw new HttpError(400, `Campo ${name} obrigatório!`);
    }
    const trimed = value.trim();
    if (trimed.length === 0) {
      throw new HttpError(400, `Campo ${name} obrigatório!`);
    }
    if (name === "email") {
      if (!/[a-zA-z0-9]@[a-zA-Z]+\.com$/.test(value)) {
        throw new HttpError(
          400,
          `Email deve respeitar esse formato ****@****.com`
        );
      }
    }
    return trimed;
  }
  private phoneValidate(value: any) {
    const trimed = value.trim();
    if (!/\+\d{2}\s\d{2}\s\d{5}\s\d{4}/.test(value)) {
      throw new HttpError(
        400,
        `Campo phone deve estar no formato +xx xx xxxxx xxxx!`
      );
    }
    if (trimed.length === 0) {
      throw new HttpError(400, `Campo phone é  obrigatório!`);
    }
    return trimed;
  }
}
