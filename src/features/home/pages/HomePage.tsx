import { NavLink } from "react-router";
import { TextEntryForm } from "../components/TextEntryForm";
import { useState } from "react";
import { AudioEntryForm } from "../components/AudioEntryForm";
import { Switch } from "@/components/ui/switch";
import { TextAlignStart } from "lucide-react";
import { AudioLines } from "lucide-react";

function EntryMode({ isAudio }: { isAudio: boolean }) {
  if (isAudio) {
    return <AudioEntryForm />;
  } else {
    return <TextEntryForm />;
  }
}

export default function HomePage() {
  const [isAudio, setIsAudio] = useState(true);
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
        <NavLink className="mx-auto" to="/categories">
          Categories
        </NavLink>
        <NavLink className="mx-auto" to="/account">
          Account
        </NavLink>
      </nav>
      <div className="flex h-65">
        <div className="flex my-auto w-full justify-center">
        <EntryMode isAudio={isAudio}/>
        </div>
      </div>
      <div className="flex w-full justify-center">
        <TextAlignStart />
        <Switch
          id="my-switch"
          className="mx-2"
          checked={isAudio}
          onCheckedChange={(e) => setIsAudio(e)}
        />
        <AudioLines />
      </div>
    </>
  );
}
