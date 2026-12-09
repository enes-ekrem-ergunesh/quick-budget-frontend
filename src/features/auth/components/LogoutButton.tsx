import { Button } from "@/components/ui/button";
import { apiLogout } from "../api";
import { setAlert } from "@/features/alert/components/Alert";
import { useNavigate } from "react-router";
import type { ApiResponseJson } from "@/lib/types";
import { MissingAccessTokenError } from "@/lib/custom-errors";

export function LogoutButton() {
  let navigate = useNavigate();
  async function handleClick() {
    // debugger;
    try {
      const res: ApiResponseJson = await (await apiLogout())?.json();
      navigate("/login");
      setAlert("Logout", res.detail as string, "success");
    } catch (error) {
      if (error instanceof MissingAccessTokenError) {
        navigate("/login");
        setAlert("Logout", "Access Token was not found. Logged out", "info");
      } else if (error instanceof TypeError) {
        setAlert("Logout Error", error.message, "danger");
      }
    }
  }
  return (
    <>
      <Button onClick={handleClick}>Logout</Button>
    </>
  );
}
