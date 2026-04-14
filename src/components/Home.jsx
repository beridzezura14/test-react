import About from "./About"
import Hero from "./Hero"

import { useState} from "react";
import Portfolio from "./Portfolio";



function Home() {

    const [count, setCount] = useState(0);
  
    const inc = () => {
      setCount(count  + 1);
      if(count === 10) {
        setCount(10);
      }
    }
    const decr = () => {
      setCount(count - 1);
  
      if(count === 0) {
        setCount(0);
      }
    }
    const reset = () => { 
      setCount(0);
    }



  return (
    <>
        <Hero count={count} inc={inc} decr={decr} reset={reset}   />
        <About />
        <Portfolio />
    </>
  )
}

export default Home