import Image from "next/image"

export default function AboutHero({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative h-[400px] w-full overflow-hidden">
      <Image
        src="/nosotros.jpg"
        alt="Laboratory equipment background"
        fill
        priority
        className="object-cover brightness-[0.7]"
      />
      <div className="absolute inset-0 bg-blue-950/50">
        <div className="container mx-auto flex h-full flex-col items-start justify-center px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-2xl text-lg text-white/90 sm:text-xl">{description}</p>
        </div>
      </div>
    </div>
  )
}