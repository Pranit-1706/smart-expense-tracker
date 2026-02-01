"use client"
import { InputBox } from "@/components/InputBox";
import { useState } from "react";

export default function Home() {
  const [textValue, setTextValue] = useState("");
  return (
    <InputBox label="name" type="text" name="Name" placeholder="Name" value="" onChange={(e)=> e.target.value}></InputBox>
  );
}
