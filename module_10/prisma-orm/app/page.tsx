import { createUser, getAllUsers } from "@/actions/action";
export default async function Home() {
  const allUsers = await getAllUsers();
  console.log(allUsers);
  return (
    <div>
      <h1> Create User</h1>
      <form action={createUser}>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <button type="submit">Create User</button>
      </form>
    </div>
  );
}
