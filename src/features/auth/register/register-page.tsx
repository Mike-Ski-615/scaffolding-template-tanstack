import { authClient } from "#/lib/auth/auth-client";
import { registerSchema } from "#/schemas/auth";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldError as SDKFieldError,
} from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Separator } from "@ui-sdk/react/separator";
import { toast } from "@ui-sdk/react/toast";
import {
  AppleIcon,
  GlobeIcon,
  LoaderCircleIcon,
  UserIcon,
  UserPlusIcon,
} from "lucide-react";

type RegisterPageProps = {
  redirectTo?: string;
};

export default function RegisterPage({ redirectTo }: RegisterPageProps) {
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: registerSchema,
    },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        { name: value.name, email: value.email, password: value.password },
        {
          onSuccess: () => {
            toast.success("注册成功，请登录");
            void navigate({
              search: redirectTo ? { redirect: redirectTo } : {},
              to: "/login",
            });
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
          },
        },
      );
    },
  });
  const submit = () => form.handleSubmit();

  return (
    <form
      method="post"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <Link to="/" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md">
              <UserIcon className="size-6" />
            </div>
            <span className="sr-only">演示</span>
          </Link>
          <h1 className="text-xl font-bold">创建账号</h1>
          <FieldDescription>
            已有账号？ <Link to="/login">登录</Link>
          </FieldDescription>
        </div>

        <form.Field name="name">
          {(nameField) => {
            const invalid =
              nameField.state.meta.isTouched && !nameField.state.meta.isValid;
            return (
              <Field name={nameField.name} invalid={invalid}>
                <FieldLabel htmlFor={nameField.name}>名称</FieldLabel>
                <Input
                  id={nameField.name}
                  name={nameField.name}
                  type="text"
                  value={nameField.state.value}
                  onBlur={nameField.handleBlur}
                  onValueChange={(value) => nameField.handleChange(value)}
                  aria-invalid={invalid}
                  placeholder="张三"
                  autoComplete="name"
                  required
                />
                {nameField.state.meta.errors.length > 0 && (
                  <SDKFieldError match>
                    {nameField.state.meta.errors[0]?.message}
                  </SDKFieldError>
                )}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="email">
          {(emailField) => {
            const invalid =
              emailField.state.meta.isTouched && !emailField.state.meta.isValid;
            return (
              <Field name={emailField.name} invalid={invalid}>
                <FieldLabel htmlFor={emailField.name}>邮箱</FieldLabel>
                <Input
                  id={emailField.name}
                  name={emailField.name}
                  type="email"
                  value={emailField.state.value}
                  onBlur={emailField.handleBlur}
                  onValueChange={(value) => emailField.handleChange(value)}
                  aria-invalid={invalid}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
                {emailField.state.meta.errors.length > 0 && (
                  <SDKFieldError match>
                    {emailField.state.meta.errors[0]?.message}
                  </SDKFieldError>
                )}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="password">
          {(passwordField) => {
            const invalid =
              passwordField.state.meta.isTouched &&
              !passwordField.state.meta.isValid;
            return (
              <Field name={passwordField.name} invalid={invalid}>
                <FieldLabel htmlFor={passwordField.name}>密码</FieldLabel>
                <Input
                  id={passwordField.name}
                  name={passwordField.name}
                  type="password"
                  value={passwordField.state.value}
                  onBlur={passwordField.handleBlur}
                  onValueChange={(value) => passwordField.handleChange(value)}
                  aria-invalid={invalid}
                  placeholder="请输入密码"
                  autoComplete="new-password"
                  required
                />
                {passwordField.state.meta.errors.length > 0 && (
                  <SDKFieldError match>
                    {passwordField.state.meta.errors[0]?.message}
                  </SDKFieldError>
                )}
              </Field>
            );
          }}
        </form.Field>

        <Button
          className="w-full"
          type="submit"
          data-size="lg"
          data-variant="default"
          pendingAnnouncement="正在注册"
          onClick={(event) => {
            event.preventDefault();
            return submit();
          }}
        >
          <UserPlusIcon data-show="idle" aria-hidden="true" />
          <LoaderCircleIcon
            data-show="pending"
            data-slot="spinner"
            aria-hidden="true"
          />
          <span>注册</span>
        </Button>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Separator decorative />
          <span>或</span>
          <Separator decorative />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Button type="button" data-variant="outline">
            <AppleIcon aria-hidden="true" />
            <span>使用 Apple 注册</span>
          </Button>
          <Button type="button" data-variant="outline">
            <GlobeIcon aria-hidden="true" />
            <span>使用 Google 注册</span>
          </Button>
        </div>

        <FieldDescription className="px-6 text-center">
          继续即表示你同意 <Link to="/">服务条款</Link> 和{" "}
          <Link to="/">隐私政策</Link>。
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
