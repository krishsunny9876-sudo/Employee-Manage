export default function Buttons({
  texts = 'Button',
  methods,
  color
}) {
  const colors = {
    cyan: 'bg-cyan-700',
    red: 'bg-red-600',
    green: 'bg-green-600',
    purple: 'bg-purple-700',
    yellow: 'bg-yellow-500'
  }
  return (
    <button
      className={`border-2 border-black ${colors[color] || colors.cyan} text-white p-1 px-3 
      rounded-[5px] cursor-pointer`}
      onClick={() => methods?.()}
    >
      {texts}
    </button>
  )
}