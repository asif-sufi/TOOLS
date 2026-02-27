import { prisma } from "@/lib/db";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";

export default async function WriteupSlugPage({ params }: { params: { slug: string } }) {
  const writeup = await prisma.writeup.findUnique({ where: { slug: params.slug } });
  if (!writeup || !writeup.isPublic) return notFound();

  return (
    <article className="prose prose-slate mx-auto max-w-3xl px-6 py-12 dark:prose-invert">
      <h1>{writeup.title}</h1>
      <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm dark:bg-amber-900/20">No exploit code published.</p>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeSanitize]}>
        {writeup.content}
      </ReactMarkdown>
    </article>
  );
}
