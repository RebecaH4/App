import { useState } from "react";
import Header from "./components/Header";

import {Toaster} from "react-hot-toast"
import Form from "./components/Form";

const App = ()=>{
  return (
    <div className="w-min-screen h-screen bg-[#F2F2F2]">
      <Header/>
      <section className="flex w-full justify-center items-center h-full">
      <Form/>
      </section>

      <Toaster 
        position="top-right"
        reverseOrder={false}
      />

    </div>
  )
}

export default App;