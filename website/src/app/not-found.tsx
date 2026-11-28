import { Compass } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Compass className="h-10 w-10 text-accent" aria-hidden="true" />
      <p className="eyebrow mt-6">Error 404</p>
      <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">This page is off the flight path</h1>
      <p className="mt-4 max-w-lg text-muted">
        The page you requested does not exist or has moved. Use the navigation above or return to the project overview.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/documentation/" variant="secondary">
          Browse documentation
        </ButtonLink>
      </div>
    </Container>
  );
}
