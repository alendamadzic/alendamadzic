import { ArrowUpRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { connects, projects, writing } from '@/lib/lists';

export default function Home() {
  return (
    <>
      {/* Profile */}
      <section className="flex flex-col gap-4">
        <Link href="https://www.threads.com/@alendamadzic">
          <h2 className="text-2xl font-semibold">@alendamadzic 👋</h2>
        </Link>
        <p className="text-muted-foreground">
          I'm a product manager currently working at{' '}
          <Link href="https://www.causeway.com/" className="underline">
            Causeway
          </Link>{' '}
          where I'm putting frontier AI into the hands of the construction industry.
        </p>
        <p className="text-muted-foreground">
          My passion is to design,{' '}
          <Link href={connects.find((connect) => connect.name === 'GitHub')?.url ?? ''} className="underline">
            develop
          </Link>{' '}
          and deliver products that hide the technical complexities into natural feeling experiences. Along with some
          fun stuff related to football and technology.
        </p>
        <p className="text-muted-foreground">
          Check out my{' '}
          <Link href="https://www.ebay.co.uk/usr/adamadzic" className="underline">
            garage sale
          </Link>
          .
        </p>
      </section>

      {/* Projects */}
      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Building</h3>
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <div key={project.title}>
              <Link href={project.link} target="_blank" className="flex flex-row items-center gap-1">
                <h4 className="font-semibold">{project.title}</h4>
                <ArrowUpRightIcon className="size-4" />
              </Link>
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Writing */}
      {writing.length > 0 && (
        <section className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-muted-foreground">Writing</h3>
          <ul className="flex flex-col gap-1 pl-5 font-serif text-muted-foreground">
            {writing.map((post) => (
              <li
                key={post.link}
                className="relative before:absolute before:top-[11px] before:-left-[18px] before:size-1 before:bg-current"
              >
                <Link href={post.link}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Reading List 
      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Reading</h3>
        <div className="flex flex-col gap-1 font-serif text-muted-foreground">
          {articles.map((article) => (
            <Link href={article.link} target="_blank" key={article.title}>
              {article.title}
            </Link>
          ))}
        </div>
      </section>*/}

      {/* Connect */}
      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Connect</h3>
        <ul>
          {connects.map((connect) => (
            <li key={connect.name}>
              <Button variant="link" className="p-0" asChild>
                <Link href={connect.url}>{connect.name}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
