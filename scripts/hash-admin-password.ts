import { hashPassword } from "@/lib/cms/password";

process.stdin.setEncoding("utf8");
let input = "";
for await (const chunk of process.stdin) input += chunk;
const password = input.replace(/\r?\n$/, "");
if (password.length < 16 || password.length > 256) {
  throw new Error("Use a password between 16 and 256 characters.");
}
console.log(hashPassword(password));
