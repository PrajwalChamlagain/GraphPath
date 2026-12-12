export default function AlgorithmCard({ name, subtitle, description, Illustration }) {
  return (
    <article className="flex h-full items-center gap-5 rounded-2xl border border-[#EADFD6] bg-[#FFFCF8] p-6 shadow-[0_2px_12px_rgba(48,32,47,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#8963C7]/40 hover:shadow-[0_10px_26px_rgba(48,32,47,0.08)]">
      <div className="h-24 w-24 shrink-0">
        <Illustration />
      </div>
      <div className="min-w-0">
        <h3 className="font-body text-lg font-semibold text-[#30202F]">{name}</h3>
        <p className="font-body mt-1 text-sm text-[#4A3A48]">{subtitle}</p>
        <p className="font-body mt-4 text-sm text-[#6E5F6B]">{description}</p>
      </div>
    </article>
  )
}