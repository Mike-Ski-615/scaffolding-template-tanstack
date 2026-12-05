import * as v from "valibot";

export const loginSchema = v.object({
  email: v.pipe(
    v.string(),
    v.minLength(1, "请输入邮箱"),
    v.email("邮箱格式不正确"),
  ),
  password: v.pipe(
    v.string(),
    v.minLength(8, "密码至少 8 位"),
    v.maxLength(128, "密码最多 128 位"),
  ),
});

export const registerSchema = v.object({
  name: v.pipe(
    v.string(),
    v.minLength(1, "请输入昵称"),
    v.maxLength(50, "昵称最多 50 个字符"),
  ),
  email: v.pipe(
    v.string(),
    v.minLength(1, "请输入邮箱"),
    v.email("邮箱格式不正确"),
  ),
  password: v.pipe(
    v.string(),
    v.minLength(8, "密码至少 8 位"),
    v.maxLength(128, "密码最多 128 位"),
  ),
});
