import { getPost, writing } from '@/lib/lists/writing';
import { renderOgImage } from '@/lib/og';

export const dynamicParams = false;

export function generateStaticParams() {
  return writing.map((post) => ({ slug: post.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const date = new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return renderOgImage({ title: post.title, description: post.description, eyebrow: `Writing · ${date}` });
}
