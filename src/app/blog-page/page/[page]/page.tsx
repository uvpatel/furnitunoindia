import { redirect } from "next/navigation";
import { getAllArticles, getCategoriesWithCounts } from "@/lib/blog/blog-utils";
import { BlogListing } from "@/components/blog/BlogListing";

export async function generateStaticParams() {
  return [{ page: "1" }, { page: "2" }];
}

export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  if (page === "1") {
    redirect("/blog-page");
  }

  const articles = getAllArticles();
  const categories = getCategoriesWithCounts();

  return <BlogListing articles={articles} categories={categories} />;
}
