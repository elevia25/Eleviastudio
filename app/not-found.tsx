import { Button, Eyebrow } from "../components/studio/shared";
export default function NotFound() {
  return (
    <section className="studio-wrap studio-section" data-reveal="fade">
      <Eyebrow>404 — Page not found</Eyebrow>
      <h1>Some ideas take a different direction.</h1>
      <p>The page you’re looking for is no longer here.</p>
      <Button href="/">Back to Home</Button>
    </section>
  );
}
