import Container from '@/components/common/Container';
import { ProjectList } from '@/components/projects/ProjectList';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { projects } from '@/config/Projects';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';

export const metadata: Metadata = {
  ...getMetadata('/dashboard/projects'),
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

export default function DashboardProjectsPage() {
  const activeProjects = projects.filter((project) => project.isWorking);

  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Projects Dashboard
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Review your portfolio projects and track what is active.
          </p>
        </div>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-muted/30 rounded-lg border p-4">
            <p className="text-muted-foreground text-sm">Total projects</p>
            <p className="text-2xl font-semibold">{projects.length}</p>
          </div>
          <div className="bg-muted/30 rounded-lg border p-4">
            <p className="text-muted-foreground text-sm">Active projects</p>
            <p className="text-2xl font-semibold">{activeProjects.length}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">
            All Projects
            {projects.length > 0 && (
              <span className="text-muted-foreground ml-2 text-sm font-normal">
                ({projects.length}{' '}
                {projects.length === 1 ? 'project' : 'projects'})
              </span>
            )}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/dashboard/projects/create">Create project</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/projects">View public page</Link>
            </Button>
          </div>
        </div>

        <ProjectList projects={projects} />
      </div>
    </Container>
  );
}
