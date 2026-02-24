interface Props {
  step: number
}

export default function ProgressBar({ step }: Props) {
  const percentage = (step / 4) * 100

  return (
    <div className="w-full bg-white/10 h-1">
      <div
        className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}