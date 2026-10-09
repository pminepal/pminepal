const fs = require('fs');
const file = 'src/components/admin/CreateNewsForm.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  'import React from "react";',
  'import React, { startTransition } from "react";\nimport { compressImage } from "@/lib/imageCompression";'
);

const actionReplace = `
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const imageFile = formData.get("file") as File;
    if (imageFile && imageFile.size > 0) {
      const compressedFile = await compressImage(imageFile);
      formData.set("file", compressedFile);
    }
    startTransition(() => {
      formAction(formData);
    });
  };
`;

code = code.replace(
  'export function CreateNewsForm({ createAction }: CreateNewsFormProps) {',
  'export function CreateNewsForm({ createAction }: CreateNewsFormProps) {\n' + actionReplace
);

code = code.replace(
  '<form action={formAction}',
  '<form action={formAction} onSubmit={handleSubmit}'
);

fs.writeFileSync(file, code);
