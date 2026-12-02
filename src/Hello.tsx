import { useEffect, useState } from 'react'

function Hello() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count > 0) alert('Hello React')
  }, [count])

  return <button onClick={() => setCount(count + 1)}>Hello</button>
}

export default Hello
