"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  name: string;
  company: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  company: "",
  phone: "",
  email: "",
  topic: "产品咨询",
  message: "",
};

const topics = ["产品咨询", "方案评估", "售后支持", "合作洽谈"];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const phone = values.phone.replace(/[\s-]/g, "");

  if (!values.name.trim()) errors.name = "请填写姓名";
  else if (values.name.trim().length < 2) errors.name = "姓名至少 2 个字符";

  if (!values.company.trim()) errors.company = "请填写公司名称";

  if (!phone) errors.phone = "请填写联系电话";
  else if (!/^(1[3-9]\d{9}|0\d{9,11}|400\d{7})$/.test(phone)) {
    errors.phone = "请填写有效的手机号、固话或 400 电话";
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "请填写有效的电子邮箱";
  }

  if (!values.message.trim()) errors.message = "请填写需求说明";
  else if (values.message.trim().length < 10) errors.message = "需求说明至少 10 个字符";

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setStatusMessage("");
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      setStatusMessage("表单接口尚未配置。请在构建前设置环境变量 NEXT_PUBLIC_FORM_ENDPOINT。");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          topic: values.topic,
          message: values.message.trim(),
          source: "chuantai-website",
        }),
      });

      if (!response.ok) {
        throw new Error(`提交失败（${response.status}）`);
      }

      setStatus("success");
      setStatusMessage("已收到您的信息，我们会尽快与您联系。");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setStatusMessage("提交未成功，请稍后重试，或直接致电联系我们。");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="姓名" htmlFor="name" error={errors.name} required>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => update("name", event.target.value)}
          />
        </Field>
        <Field label="公司名称" htmlFor="company" error={errors.company} required>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            aria-invalid={Boolean(errors.company)}
            onChange={(event) => update("company", event.target.value)}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="联系电话" htmlFor="phone" error={errors.phone} required>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => update("phone", event.target.value)}
          />
        </Field>
        <Field label="电子邮箱" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            onChange={(event) => update("email", event.target.value)}
          />
        </Field>
      </div>
      <Field label="需求类型" htmlFor="topic">
        <select
          id="topic"
          name="topic"
          value={values.topic}
          onChange={(event) => update("topic", event.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-white px-3 text-sm text-ink focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        >
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>
      <Field label="需求说明" htmlFor="message" error={errors.message} required>
        <Textarea
          id="message"
          name="message"
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          placeholder="请简要说明产线类型、关注的问题或期望的交付时间"
          onChange={(event) => update("message", event.target.value)}
        />
      </Field>
      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? "提交中…" : "提交需求"}
      </Button>
      {statusMessage ? (
        <p
          role="status"
          className={status === "success" ? "text-sm text-primary" : "text-sm text-destructive"}
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>
        {label}
        {required ? <span className="ml-1 text-destructive">*</span> : null}
      </Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
