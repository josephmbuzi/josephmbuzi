import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';

export const metadata: Metadata = {
  ...getMetadata('/dashboard/blog/create'),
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

export default function DashboardCreateBlogPage() {
  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Create Blog Post
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Draft a new blog post and publish when it is ready.
          </p>
        </div>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle>Post details</CardTitle>
            <CardDescription>
              These fields map to the blog frontmatter and MDX content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Next.js data fetching mistakes"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" name="role" placeholder="Author" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <Input
                    id="slug"
                    name="slug"
                    placeholder="nextjs-data-fetching-mistakes"
                  />
                  <p className="text-muted-foreground text-xs">
                    Used for the URL and file name in `src/data/blog`.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Publish date</Label>
                  <Input id="date" name="date" type="date" />
                </div>
                <div className="flex items-center justify-between rounded-lg border px-4 py-3">
                  <div className="space-y-1">
                    <Label htmlFor="isPublished">Published</Label>
                    <p className="text-muted-foreground text-xs">
                      Unpublished posts are hidden from the blog.
                    </p>
                  </div>
                  <Switch id="isPublished" name="isPublished" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Short summary used on the blog list and metadata."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="image">Hero image</Label>
                  <Input
                    id="image"
                    name="image"
                    placeholder="/blog/hero-image.png"
                  />
                  <p className="text-muted-foreground text-xs">
                    Provide a public URL or a path in `public/`.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    name="tags"
                    placeholder="nextjs, frontend, performance"
                  />
                  <p className="text-muted-foreground text-xs">
                    Comma-separated list.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content (MDX)</Label>
                <Textarea
                  id="content"
                  name="content"
                  rows={12}
                  placeholder="Start writing your post in MDX..."
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="button">Save draft</Button>
                <Button type="button" variant="outline">
                  Publish
                </Button>
                <Button asChild type="button" variant="ghost">
                  <Link href="/dashboard">Back to dashboard</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
