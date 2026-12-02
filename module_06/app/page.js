import { Cabin_Sketch } from "next/font/google";
import { redirect } from "next/navigation";

export default function Home() {
const isLoggedIn = false;

if(!isLoggedIn){
  redirect("/login")
}
console.log("You are logged in")
  return (
    <h1>Current Pathname </h1>
  );
}
