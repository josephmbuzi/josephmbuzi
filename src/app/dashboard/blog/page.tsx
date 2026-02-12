import { BlogList } from '@/components/blog/BlogList';
import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { getAllTags, getPublishedBlogPosts } from '@/lib/blog';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';

export const metadata: Metadata = {
  ...getMetadata('/dashboard/blog'),
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function DashboardBlogPage() {
  const posts = getPublishedBlogPosts();
  const tags = getAllTags();

  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Blog Dashboard
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Review published posts and keep your topics organized.
          </p>
        </div>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-muted/30 rounded-lg border p-4">
            <p className="text-muted-foreground text-sm">Published posts</p>
            <p className="text-2xl font-semibold">{posts.length}</p>
          </div>
          <div className="bg-muted/30 rounded-lg border p-4">
            <p className="text-muted-foreground text-sm">Tags</p>
            <p className="text-2xl font-semibold">{tags.length}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">
            All Posts
            {posts.length > 0 && (
              <span className="text-muted-foreground ml-2 text-sm font-normal">
                ({posts.length} {posts.length === 1 ? 'post' : 'posts'})
              </span>
            )}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/dashboard/blog/create">Create blog</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/blog">View public page</Link>
            </Button>
          </div>
        </div>

        <BlogList posts={posts} />
      </div>
    </Container>
  );
}
