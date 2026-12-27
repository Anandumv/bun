import { expectAssignable, expectType } from "./utilities";

// https://github.com/oven-sh/bun/issues/51811
// Request.formData() (typed via undici-types) must be assignable to the global FormData.
function takesFormData(form: FormData): number {
  return form.getAll("x").length;
}

export async function plain(request: Request): Promise<number> {
  return takesFormData(await request.formData());
}

Bun.serve({
  port: 0,
  async fetch(request) {
    const form = await request.formData();
    return new Response(String(takesFormData(form)));
  },
});

{
  const form = new FormData();
  expectType(form.values()).is<IterableIterator<Bun.FormDataEntryValue>>();
  expectType(form.entries()).is<IterableIterator<[string, Bun.FormDataEntryValue]>>();
  expectAssignable<FormData>(form);
}
