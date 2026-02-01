"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { FormCard } from "@/components/FormCard";
import { InputBox } from "@/components/InputBox";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function SignUpPage() {
    const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const clickButton = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("/api/signup", {
        name,
        email,
        password,
      });

      if (response.status === 201) {
        router.push("/login");
      }
    } catch (err: any) {
      const message = err.response?.data?.error || "Signup Failed";
      console.log(err)
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <FormCard
        title="Welcome Here"
        subtitle="Please enter your details to sign up"
      >
        {error && (
          <p className="text-red-500 text-xs text-center font-medium bg-red-50 p-2 rounded-lg">
            {error}
          </p>
        )}

        <InputBox
          label="Name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></InputBox>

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
          text="Sign Up"
          onClick={clickButton}
          disabled={loading}
          isLoading={loading}
        ></PrimaryButton>

        <p className="text-center text-sm text-gray-500 mt-2">
          Already have an account?{" "}
          <span
            onClick={() => {
              router.push("/login");
            }}
            className="text-orange-600 font-semibold cursor-pointer"
          >
            Login
          </span>
        </p>
      </FormCard>
    </div>
  );
}
