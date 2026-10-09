import { Pool } from "pg";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import https from "https";

const DATABASE_URL = process.env.DATABASE_URL;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

if (!DATABASE_URL || !SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error("DATABASE_URL, SUPABASE_URL, and SUPABASE_KEY are required");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const pool = new Pool({ connectionString: DATABASE_URL });

const boardMembersData = [
  {
    name: "Utkrist Shrestha",
    role: "President, PMI Nepal Chapter",
    bio: "Utkrist Shrestha is a project management professional, engineer, and business leader with over a decade of experience across engineering, oil and gas, sourcing, procurement, and professional education. He is a PMP-certified professional and currently serves as the President of the PMI Nepal Chapter, where he is committed to advancing project management practices, professional development, and the project management community in Nepal.\n\nHe holds an Executive MBA from Leeds Beckett University, UK, and a Bachelor's degree in Mechanical Engineering from the Institute of Engineering (IOE), Pulchowk Campus. He began his professional career in the oil and gas sector in Abu Dhabi, where he worked for over eight years as a Project Engineer, gaining extensive experience in procurement, sourcing, vendor management, technical and commercial evaluation, and project execution.\n\nCurrently, Utkrist serves as Project Lead at Sourcing Nepal and COO at Line Academy, where he is involved in international sourcing, business development, and professional trainings. Through his leadership and diverse industry experience, he aims to strengthen the project management profession in Nepal and create greater opportunities for PMI members and aspiring project professionals.",
    order: 1,
    driveId: "157yueYfgPZ-WQj5hwoIcVX2AOhRstP_M",
    email: "utkristshrestha2047@gmail.com",
    linkedin: "https://www.linkedin.com/in/utkrist-shrestha-pmp%C2%AE-2424278b",
  },
  {
    name: "Dr. Rajeev Pandey",
    role: "Board Member",
    bio: "Project and Program Management Consultant, Coach and Researcher. Dr. Pandey is an experienced PMP-certified leader with over 20 years of experience across project and program management, coaching, and strategic research.",
    order: 2,
    driveId: "10kKT_WGUzL4VkUPqsG516F8Lvv5p2ADN",
    email: "dr.rajeev.psu@gmail.com",
    linkedin: "https://www.linkedin.com/in/rajeev-pandey-emba-pmp%C2%AE-02867320/",
  },
  {
    name: "Suresh Aryal",
    role: "Board Member",
    bio: "A PMI certified Project Management Professional (PMP) and graduate in project management with 13 years of experience. Involved in engineering consultancy as project coordinator and director, with expertise in project scheduling, PMO, risk assessment, procurement, and contract management.",
    order: 3,
    driveId: "1JzB-y9IFaySbDDLXbU5qq6wk5mPmankN",
    email: "suresh.aryal2026@gmail.com",
    linkedin: "https://www.linkedin.com/in/suresh-aryal-pmp-%C2%AE-06267b54/",
  },
  {
    name: "Rup Kumar B.K.",
    role: "Board Member",
    bio: "A seasoned Project Management Professional (PMP) with over 15 years of experience leading multi-sectoral development initiatives across trade, economic growth, environment, and community development. Dedicated to institutionalizing standardized project management practices within Nepal's development sector, driving operational excellence, and mentoring emerging professionals. Actively contributing to the PMI Nepal Chapter to foster professional networking, capacity building, and collaborative growth across the region.",
    order: 4,
    driveId: "1SRhdLSFEtV5DVGcV5pWFXg559AN9hY-g",
    email: "rupp.krr@gmail.com",
    linkedin: "https://www.linkedin.com/in/bkrup/",
  },
];

async function tryDownloadDriveImage(driveId: string): Promise<Buffer | null> {
  const url = `https://drive.google.com/uc?export=download&id=${driveId}`;
  return new Promise((resolve) => {
    https
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode === 302 || res.statusCode === 303) {
          const redirectUrl = res.headers.location;
          if (redirectUrl && !redirectUrl.includes("accounts.google.com")) {
            https
              .get(redirectUrl, { headers: { "User-Agent": "Mozilla/5.0" } }, (r2) => {
                const chunks: Buffer[] = [];
                r2.on("data", (chunk) => chunks.push(chunk));
                r2.on("end", () => {
                  const buf = Buffer.concat(chunks);
                  const isHtml = buf.slice(0, 100).toString().includes("<!doctype html");
                  resolve(isHtml ? null : buf);
                });
              })
              .on("error", () => resolve(null));
            return;
          }
          resolve(null);
          return;
        }

        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          const isHtml = buf.slice(0, 100).toString().includes("<!doctype html");
          resolve(isHtml ? null : buf);
        });
      })
      .on("error", () => resolve(null));
  });
}

async function uploadToSupabase(buffer: Buffer, filename: string): Promise<string> {
  const webpBuffer = await sharp(buffer)
    .webp({ quality: 85 })
    .toBuffer();

  const uploadPath = `board/${filename}.webp`;

  const { error } = await supabase.storage
    .from("images")
    .upload(uploadPath, webpBuffer, {
      contentType: "image/webp",
      upsert: true,
    });

  if (error) {
    console.error("Error uploading to Supabase images bucket:", error);
    throw error;
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("images").getPublicUrl(uploadPath);

  return publicUrl;
}

export async function syncBoardMembers() {
  console.log("Syncing board members from spreadsheet...");

  for (const m of boardMembersData) {
    // Check if already in database
    const existing = await pool.query(
      'SELECT id, "imageUrl" FROM "BoardMember" WHERE name = $1 LIMIT 1',
      [m.name]
    );

    let imageUrl: string | null = null;
    if (existing.rows.length > 0 && existing.rows[0].imageUrl) {
      imageUrl = existing.rows[0].imageUrl;
    } else {
      console.log(`Checking photo for ${m.name} (Drive ID: ${m.driveId})...`);
      const imgBuffer = await tryDownloadDriveImage(m.driveId);
      if (imgBuffer && imgBuffer.length > 500) {
        console.log(`Downloaded photo for ${m.name} (${imgBuffer.length} bytes), uploading to Supabase...`);
        const slug = m.name.toLowerCase().replace(/[^a-z0-9]/g, "_");
        imageUrl = await uploadToSupabase(imgBuffer, slug);
        console.log(`Uploaded to Supabase: ${imageUrl}`);
      } else {
        console.log(`Google Drive photo for ${m.name} requires public permission on the Google Drive folder.`);
      }
    }

    if (existing.rows.length > 0) {
      await pool.query(
        'UPDATE "BoardMember" SET role = $1, bio = $2, "order" = $3, "imageUrl" = COALESCE($4, "imageUrl"), "updatedAt" = NOW() WHERE id = $5',
        [m.role, m.bio, m.order, imageUrl, existing.rows[0].id]
      );
      console.log(`Updated board member: ${m.name}`);
    } else {
      await pool.query(
        'INSERT INTO "BoardMember" (id, name, role, bio, "imageUrl", "order", "createdAt", "updatedAt") VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, NOW(), NOW())',
        [m.name, m.role, m.bio, imageUrl, m.order]
      );
      console.log(`Inserted board member: ${m.name}`);
    }
  }

  console.log("Board members synchronized successfully!");
  await pool.end();
}

syncBoardMembers().catch(console.error);
