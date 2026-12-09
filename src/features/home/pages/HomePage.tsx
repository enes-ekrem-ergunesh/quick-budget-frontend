import { NavLink } from "react-router";
import { TextEntryForm } from "../components/TextEntryForm";

export default function HomePage() {
  return (
    <>
      <h1>Home page</h1>

    <nav className="flex">
      <NavLink className="mx-auto" to="/" end>
        Home
      </NavLink>
      <NavLink className="mx-auto" to="/entries" end>
        Entries
      </NavLink>
      <NavLink className="mx-auto" to="/categories">Categories</NavLink>
      <NavLink className="mx-auto" to="/account">Account</NavLink>
    </nav>
    <div className="flex w-full justify-center mt-5">
    <TextEntryForm/>
    </div>
    </>
  );
}
