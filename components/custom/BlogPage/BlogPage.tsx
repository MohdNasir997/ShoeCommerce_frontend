
import Image from "next/image"
import Link from "next/link"

export default function BlogPageComponent() {
  return (
    <div className="flex flex-col gap-12 lg:grid lg:grid-cols-[3fr,1fr] lg:gap-16">
      <article className="prose prose-gray max-w-none dark:prose-invert">
        <div className="space-y-4 not-prose">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl p-2 mb-2">
            The Surprising Benefits of Laughter: Why You Should Embrace the Giggles
          </h1>
          <div className="flex items-center gap-4 text-muted-foreground mb-2 p-2">
            <div className="flex items-center gap-2">
              <Image src="/images/ceo.jpg" alt="Author Avatar" width={400} height={400} className="h-8 w-8 rounded-full" />
              <span>John Doe</span>
            </div>
            <span>|</span>
            <time dateTime="2023-07-16">June 16, 2025</time>
          </div>
        </div>
        <p className="text-lg text-muted-foreground mb-4 p-2">
          Laughter is often described as the best medicine, and for good reason. Beyond its ability to lift our spirits
          and bring us joy, laughter has a profound impact on our physical and mental well-being. In this blog post,
          we'll explore the surprising benefits of laughter and why you should embrace the giggles in your daily life.
        </p>
        <h2 className="mb-4 text-2xl p-2">Boosts the Immune System</h2>
        <p className="mb-4 p-2">
          Laughter has been shown to increase the production of antibodies, which are the body's natural defense against
          illness and disease. When we laugh, our body releases endorphins, which can help reduce stress and
          inflammation, both of  which can weaken the immune system. By incorporating more laughter into your life, you
          can help strengthen your body's ability to fight off infections and illnesses.
        </p>
        <figure>
          <Image
            src="/images/item_1.jpg"
            alt="item_1"
            width={800}
            height={450}
            className="aspect-video overflow-hidden rounded-lg object-cover p-2"
          />
          <figcaption className="p-2">Laughter can boost your immune system.</figcaption>
        </figure>
        <h2 className="mb-4 text-2xl p-2">Reduces Stress and Anxiety</h2>
        <p className="mb-4 p-2">
          In today's fast-paced world, stress and anxiety have become all too common. Laughter, however, can be a
          powerful tool in combating these negative emotions. When we laugh, our body releases endorphins, which can
          help reduce the levels of cortisol, the stress hormone, in our system. This can lead to a more relaxed and
          calm state of mind, helping us better manage the challenges we face in our daily lives.
        </p>
        <h2 className="mb-4 text-2xl p-2">Strengthens Social Connections</h2>
        <p className="mb-4 p-2">
          Laughter is a universal language that can bring people together and strengthen social connections. When we
          laugh with others, we create a shared experience that can foster a sense of belonging and camaraderie. This
          can be especially beneficial for those who may struggle with social anxiety or isolation, as laughter can help
          break down barriers and facilitate meaningful interactions.
        </p>
        <figure>
          <Image
            src="/images/item_2.jpg"
            alt="item_2"
            width={800}
            height={450}
            className="aspect-video overflow-hidden rounded-lg object-cover p-2"
          />
          <figcaption className="p-2">Laughter can strengthen social connections.</figcaption>
        </figure>
        <h2 className="mb-4 text-2xl p-2">Improves Cardiovascular Health</h2>
        <p className="mb-4 p-2">
          Believe it or not, laughter can also have a positive impact on your heart health. Studies have shown that
          laughter can improve blood flow, lower blood pressure, and reduce the risk of heart disease. This is because
          laughter can help relax the inner lining of blood vessels, known as the endothelium, which plays a crucial
          role in regulating blood flow and pressure.
        </p>
        <p className="mb-4 p-2">
          In conclusion, the benefits of laughter are numerous and far-reaching. From boosting the immune system to
          strengthening social connections, incorporating more laughter into your life can have a profound impact on
          your overall well-being. So, the next time you feel the urge to giggle, embrace it – your body and mind will
          thank you.
        </p>
      </article>
      <aside className="space-y-8">
        <div className="rounded-lg border bg-background p-6">
          <h3 className="text-xl font-bold">Related Posts</h3>
          <div className="mt-4 grid gap-4">
            <Link href="#" className="group grid grid-cols-[60px,1fr] items-start gap-4" prefetch={false}>
              <Image
                src="/images/item_3.jpg"
                alt="Related Post Image"
                width={60}
                height={60}
                className="aspect-square rounded-md object-cover"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-medium group-hover:underline">
                  The Power of Positivity: Unlocking Your Happiness
                </h4>
                <p className="text-sm text-muted-foreground">
                  Discover how a positive mindset can transform your life.
                </p>
              </div>
            </Link>
            <Link href="#" className="group grid grid-cols-[60px,1fr] items-start gap-4" prefetch={false}>
              <Image
                src="/images/item_3.jpg"
                alt="Related Post Image"
                width={60}
                height={60}
                className="aspect-square rounded-md object-cover"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-medium group-hover:underline">
                  Mindfulness Meditation: A Path to Inner Peace
                </h4>
                <p className="text-sm text-muted-foreground">
                  Learn how to cultivate a mindful practice for a calmer life.
                </p>
              </div>
            </Link>
            <Link href="#" className="group grid grid-cols-[60px,1fr] items-start gap-4" prefetch={false}>
              <Image
                src="/images/item_3.jpg"
                alt="Related Post Image"
                width={60}
                height={60}
                className="aspect-square rounded-md object-cover"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-medium group-hover:underline">
                  The Art of Gratitude: Cultivating a Thankful Mindset
                </h4>
                <p className="text-sm text-muted-foreground">
                  Discover the transformative power of gratitude in your life.
                </p>
              </div>
            </Link>
          </div>
        </div>
        <div className="rounded-lg border bg-background p-6">
          <h3 className="text-xl font-bold">Categories</h3>
          <div className="mt-4 grid gap-2">
            <Link
              href="#"
              className="flex items-center justify-between rounded-md bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/50"
              prefetch={false}
            >
              <span>Wellness</span>
              <span className="text-muted-foreground">12</span>
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between rounded-md bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/50"
              prefetch={false}
            >
              <span>Mindfulness</span>
              <span className="text-muted-foreground">8</span>
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between rounded-md bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/50"
              prefetch={false}
            >
              <span>Productivity</span>
              <span className="text-muted-foreground">15</span>
            </Link>
            <Link
              href="#"
              className="flex items-center justify-between rounded-md bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/50"
              prefetch={false}
            >
              <span>Lifestyle</span>
              <span className="text-muted-foreground">20</span>
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )
}