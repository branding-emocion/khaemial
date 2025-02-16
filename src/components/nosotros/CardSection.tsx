export default function MissionSection({ title, description }: { title: string; description: string }) {
    return (
      <section className="bg-[#EDEFFC] py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-gray-900 ">{title}</h2>
            <p className=" leading-relaxed text-gray-600">
              {description}
            </p>
          </div>
        </div>
      </section>
    )
}
    