import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { experiences } from '@/config/Experience';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { projects } from '@/config/Projects';
import { getAllTags, getPublishedBlogPosts } from '@/lib/blog';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';

export const metadata: Metadata = {
  ...getMetadata('/dashboard'),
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

export default function DashboardPage() {
  const publishedPosts = getPublishedBlogPosts();
  const tags = getAllTags();
  const activeProjects = projects.filter((project) => project.isWorking).length;
  const currentRoles = experiences.filter(
    (experience) => experience.isCurrent,
  ).length;

  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Dashboard
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            CMS overview for your work, projects, and blog content.
          </p>
        </div>

        <Separator />

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Work & Projects</CardTitle>
              <CardDescription>
                Track your active roles and portfolio projects.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-sm">Projects</p>
                  <p className="text-2xl font-semibold">{projects.length}</p>
                  <p className="text-muted-foreground text-xs">
                    {activeProjects} active
                  </p>
                </div>
                <div className="bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-sm">
                    Work Experience
                  </p>
                  <p className="text-2xl font-semibold">
                    {experiences.length}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {currentRoles} current
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/dashboard/projects">View projects</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/work-experience">View work</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/projects/create">Create project</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blogs</CardTitle>
              <CardDescription>
                Keep your posts organized and discoverable.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-sm">
                    Published posts
                  </p>
                  <p className="text-2xl font-semibold">
                    {publishedPosts.length}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Live on the blog
                  </p>
                </div>
                <div className="bg-muted/30 rounded-lg border p-4">
                  <p className="text-muted-foreground text-sm">Tags</p>
                  <p className="text-2xl font-semibold">{tags.length}</p>
                  <p className="text-muted-foreground text-xs">
                    Total categories
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/blog">View blog</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/blog/create">Create post</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </Container>
  );
}
