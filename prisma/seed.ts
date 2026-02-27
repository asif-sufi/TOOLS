import { PrismaClient, ProjectType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.project.createMany({
    data: [
      {
        title: "Secure Recon Pipeline",
        slug: "secure-recon-pipeline",
        summary: "Automated subdomain discovery and prioritization with guardrails.",
        securityNotes: "Runs isolated workers with strict egress rules.",
        techTags: ["Go", "Nuclei", "Next.js"],
        category: ProjectType.RECON
      }
    ],
    skipDuplicates: true
  });

  await prisma.writeup.create({
    data: {
      title: "IDOR via Insecure Tenant Scoping",
      slug: "idor-tenant-scope",
      excerpt: "A practical writeup on broken object authorization.",
      content: "# IDOR Case Study\n\nNo exploit code published.",
      category: "Auth",
      isPublic: true,
      publishedAt: new Date()
    }
  }).catch(() => null);
}

main().finally(() => prisma.$disconnect());
