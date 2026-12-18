import { Suspense } from "react"

// Over 12.8 kB of HTML before the boundary, then a boundary over 500 B.
const filler = Array.from({ length: 400 }, (_, i) => <p key={i}>filler paragraph {i}</p>)
const content = Array.from({ length: 40 }, (_, i) => <span key={i}>boundary content {i}</span>)

export default function Page() {
  return (
    <main>
      {filler}
      <Suspense fallback={<p>loading</p>}>
        <div>{content}</div>
      </Suspense>
    </main>
  )
}

export function getServerSideProps() {
  return { props: {} }
}
