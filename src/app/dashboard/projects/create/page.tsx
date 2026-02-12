import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';

export const metadata: Metadata = {
  ...getMetadata('/dashboard/projects/create'),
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

export default function DashboardCreateProjectPage() {
  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Create Project
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            Add a new portfolio project to your CMS.
          </p>
        </div>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle>Project details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted-foreground space-y-2 text-sm">
              <p>
                This is a placeholder for the project creation form. Tell me
                which fields you want first (title, description, tech stack,
                links, images, status, etc.) and I will wire it up.
              </p>
              <p>
                For now, you can manage projects via
                {' '}
                <Link className="underline" href="/dashboard/projects">
                  the projects dashboard
                </Link>
                .
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/dashboard/projects">Back to projects</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/projects">View public page</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
