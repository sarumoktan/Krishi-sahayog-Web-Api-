import { IsBoolean, IsIn, IsNotEmpty, IsOptional, Matches } from "class-validator";

const ROLES = ["farmer", "buyer", "expert", "officer"] as const;
export type AuthRole = (typeof ROLES)[number];

const EMAIL_OR_PHONE =
  /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9\s()-]{7,15})$/;

export class LoginDto {
  @IsIn(ROLES)
  role: AuthRole = "farmer";

  @Matches(EMAIL_OR_PHONE, {
    message: "Enter a valid phone number or email address.",
  })
  identifier = "";

  @IsNotEmpty({ message: "Enter your password." })
  password = "";

  @IsOptional()
  @IsBoolean()
  rememberMe = false;
}