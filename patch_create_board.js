const fs = require('fs');
const file = 'src/components/admin/CreateBoardMemberForm.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  'import React from "react";',
  'import React, { startTransition } from "react";\nimport { compressImage } from "@/lib/imageCompression";'
);

const actionReplace = `
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const imageFile = formData.get("image") as File;
    if (imageFile && imageFile.size > 0) {
      const compressedFile = await compressImage(imageFile);
      formData.set("image", compressedFile);
    }
    startTransition(() => {
      formAction(formData);
    });
  };
`;

code = code.replace(
  'const handleImageChange =',
  actionReplace + '\n  const handleImageChange ='
);

code = code.replace(
  '<form action={formAction}',
  '<form action={formAction} onSubmit={handleSubmit}'
);

fs.writeFileSync(file, code);
