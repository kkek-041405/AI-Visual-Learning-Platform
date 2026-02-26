import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
      <div style={{ fontWeight: 700 }}>AI Visual</div>
      <div>
        <Link href="/">Home</Link>
        <Link href="/about" style={{ marginLeft: 12 }}>About</Link>
      </div>
    </nav>
  )
}
