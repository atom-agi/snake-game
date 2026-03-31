import SnakeGame from '../components/SnakeGame'

export default function Page() {
  return (
    <main style={{padding:20,display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
      <h1>Snake</h1>
      <SnakeGame />
    </main>
  )
}
