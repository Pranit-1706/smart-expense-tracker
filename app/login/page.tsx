"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FormCard } from "@/components/FormCard";
import { InputBox } from "@/components/InputBox";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const clickButton = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("/api/login", {
        email,
        password,
      });

      if (response.status === 200) {
        router.push("/dashboard");
      }
    } catch (err: any) {
      const message = err.response?.data?.error || "Login Failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-[#0B1220]">
      <FormCard
        title="Welcome Back"
        subtitle="Please enter your details to sign in"
      >
        {error && (
          <p className="text-[#FCA5A5] text-xs text-center font-medium bg-[#7F1D1D]/20 border border-[#7F1D1D]/30 p-2 rounded-lg">
            {error}
          </p>
        )}

        <InputBox
          label="Email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></InputBox>

        <InputBox
          label="Password"
          placeholder="1234"
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        ></InputBox>

        <PrimaryButton
          text="Log In"
          onClick={clickButton}
          disabled={loading}
          isLoading={loading}
        ></PrimaryButton>

        <p className="text-center text-sm text-[#9CA3AF] mt-2">
          Don't have an account?{" "}
          <span
            onClick={() => {
              router.push("/signup");
            }}
            className="text-[#16A085] font-semibold cursor-pointer hover:text-[#1ABC9C] transition-colors"
          >
            Sign Up
          </span>
        </p>
      </FormCard>
    </div>
  );
}
