// Reads a text field from submitted form data. A missing field or a file
// (anything that isn't a string) reads as "", so it fails validation
// instead of being stored as "[object File]".
export function readTextField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
