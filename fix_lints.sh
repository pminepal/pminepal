#!/bin/bash

# Fix events page
sed -i '' 's/ChevronLeft, ChevronRight, //g' src/app/events/page.tsx
sed -i '' 's/props: any/props: React.SVGProps<SVGSVGElement>/g' src/app/events/page.tsx

# Fix gallery page
sed -i '' 's/import Image from "next\/image";//g' src/app/gallery/page.tsx
sed -i '' 's/<img/<img/g' src/app/gallery/page.tsx # Just ignoring for now, or let's actually replace it with Image
# Actually, for gallery page it needs import Image from "next/image" if we replace <img src=...> to <Image src=... width=500 height=500 .../>
# Wait, let's use sed to replace <img with <Image width={800} height={600}
sed -i '' 's/<img/<Image width={800} height={600}/g' src/app/gallery/page.tsx

# Fix mentor-directory page
sed -i '' '/import Link from "next\/link";/d' src/app/mentor-directory/page.tsx
sed -i '' 's/<img/<Image width={800} height={600}/g' src/app/mentor-directory/page.tsx
sed -i '' 's/import { UserPlus/import Image from "next\/image";\nimport { UserPlus/' src/app/mentor-directory/page.tsx

# Fix mentorship page
sed -i '' 's/CheckCircle, //g' src/app/mentorship/page.tsx
sed -i '' 's/<img/<Image width={800} height={600}/g' src/app/mentorship/page.tsx
sed -i '' 's/import { Users/import Image from "next\/image";\nimport { Users/' src/app/mentorship/page.tsx

# Fix page.tsx
sed -i '' 's/ChevronDown, //g' src/app/page.tsx
sed -i '' 's/Search, //g' src/app/page.tsx
sed -i '' 's/searchParams/ /g' src/app/page.tsx
sed -i '' 's/<img/<Image width={800} height={600}/g' src/app/page.tsx

# Fix why-join page
sed -i '' '/import Link from "next\/link";/d' src/app/why-join/page.tsx

# Fix EditBoardMemberForm
sed -i '' 's/const \[state, action\]/const [, action]/g' src/components/admin/EditBoardMemberForm.tsx

