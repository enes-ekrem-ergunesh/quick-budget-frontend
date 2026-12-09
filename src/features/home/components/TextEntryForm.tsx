import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { postQuickTextEntryFormFields } from "../constants";
import type { EntryModel } from "@/features/entry/types";
import { apiPostQuickTextEntry } from "../api";
import { setAlert } from "@/features/alert/components/Alert";

export function TextEntryForm() {
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const textEntry = formData
      .get(postQuickTextEntryFormFields.text_entry)
      ?.toString();
    console.log(textEntry);

    try {
      const entry: EntryModel = await (
        await apiPostQuickTextEntry(textEntry ? textEntry : "")
      )?.json();
      setAlert("New Entry", `Entry created: ${entry.title}`, "success");
      const text_entry_field = document.getElementById(
        postQuickTextEntryFormFields.text_entry,
      ) as HTMLInputElement;
      text_entry_field.value = "";
    } catch (error) {
      if (error instanceof TypeError) {
        setAlert("New Entry", error.message, "danger");
      }
    }
  }

  return (
    <>
      <div className="w-full max-w-md">
        <form id={postQuickTextEntryFormFields.form} onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <Input
                id={postQuickTextEntryFormFields.text_entry}
                name={postQuickTextEntryFormFields.text_entry}
                type="text"
                placeholder="Milk 5"
              />
            </Field>
            <Field>
              <Button type="submit">Submit</Button>
            </Field>
          </FieldGroup>
        </form>
      </div>
    </>
  );
}
