import { IsIn, IsNotEmpty, Matches, MinLength } from "class-validator";
import { Match } from "./match.decorator";

const ROLES = ["farmer", "buyer", "expert", "officer"] as const;
export type AuthRole = (typeof ROLES)[number];

const EMAIL_OR_PHONE =
  /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9\s()-]{7,15})$/;

export class RegisterDto {
  @IsIn(ROLES)
  role: AuthRole = "farmer";

  @IsNotEmpty({ message: "Enter your full name." })
  name = "";

  @Matches(EMAIL_OR_PHONE, {
    message: "Enter a valid phone number or email address.",
  })
  identifier = "";

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: "Use at least one letter and one number.",
  })
  @MinLength(8, { message: "Use at least 8 characters." })
  password = "";

  @Match("password", { message: "Passwords don't match." })
  confirmPassword = "";
}