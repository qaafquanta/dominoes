'use client'
import {countDoubleNumbers, flipCards, removeDuplicate, sortDesc, sortAsc, removeBySum} from "../functions/functions"
import {useState} from 'react'
import Swal from "sweetalert2"
const dominoesHard = [[1, 2],[1, 1],[4, 1],[3, 3],[6, 1],[5,5],[2,4]]

export default function Home() {
  const [dominoes,setDominoes]=useState(dominoesHard)
  const [numberToRemove, setNumberToRemove]=useState("")

  const handleRemoveDup =()=>{
    setDominoes(removeDuplicate(dominoes));
  }

  const handleReset= () => {
    setDominoes(dominoesHard)
    Swal.fire({
      position: "top",
      text: "Dominoes have been reset",
      icon: "success",
      confirmButtonColor: "#EC7FA9", 
      background: "#FFEDFA", 
    });
  }
  
  const handleSubmit=(e) => {
    e.preventDefault();
    setDominoes(removeBySum(dominoes,Number(numberToRemove)))
  }
  return (
    <main className="bg-[#FFEDFA] w-full h-screen flex justify-center items-center font-grotesk">
      <div className="flex flex-col  w-150 h-180">
        <h1 className="text-black font-bold text-4xl">Dominoes</h1>
        <p className="text-black/50 mt-2 text-xs">Selection test - 06/11/2025 - Qaaf Quanta</p>
        <section className="flex flex-col text-black mt-3 border-gray-500/50
         border p-5 rounded bg-gray-500/10">
          <h2 className="text-xl">Source</h2>
          <div className="flex gap-2 mt-5">
            {dominoesHard.map((domino,index)=>
              <div key={index} className="h-10 w-20 bg-white border rounded-sm grid grid-cols-2 items-center">
                <div className="h-full border-r flex justify-center items-center"><p className="text-center">{domino[0]}</p></div>
                <div className="h-full flex justify-center items-center"><p className="text-center">{domino[1]}</p></div>
              </div>
            )}
          </div>
        </section>
        <section className="flex flex-col text-black mt-5 border-gray-500/50 border p-5 rounded bg-gray-500/10">
          <h2 className="text-xl">Double Numbers</h2>
          <div className="h-10 w-10 bg-white border rounded-sm flex justify-center items-center mt-5">
            <p>
              {
                countDoubleNumbers(dominoes)
              }
            </p>
          </div>
        </section>
        <section className="flex gap-4 mt-10 ">
            {dominoes.map((domino,index)=>
              <div key={index} className="text-black h-20 w-10 bg-white border rounded-sm grid grid-rows-2 items-center">
                <div className="h-full border-b flex justify-center items-center"><p className="text-center">{domino[0]}</p></div>
                <div className="h-full flex justify-center items-center"><p className="text-center">{domino[1]}</p></div>
              </div>
            )}
        </section>
        <section className="mt-10 grid grid-cols-5 h-10 gap-3 text-white font-semibold text-sm">
            <button className="bg-[#EC7FA9] rounded hover:scale-101 active:border-[#EC7FA9] border active:bg-white active:text-[#EC7FA9] transition"
              onClick={()=>setDominoes(sortAsc(dominoes))}
              >Sort by Asc</button>
            <button className="bg-[#EC7FA9] rounded hover:scale-101 active:border-[#EC7FA9] border active:bg-white active:text-[#EC7FA9] transition"
              onClick={()=>setDominoes(sortDesc(dominoes))}
              >Sort by Desc</button>
            <button className="bg-[#EC7FA9] rounded hover:scale-101 active:border-[#EC7FA9] border active:bg-white active:text-[#EC7FA9] transition"
              onClick={()=>setDominoes(flipCards(dominoes))}
              >Flip</button>
            <button className="bg-[#EC7FA9] rounded hover:scale-101 active:border-[#EC7FA9] border active:bg-white active:text-[#EC7FA9] transition"
              onClick={handleRemoveDup}
              >Remove Dup</button>
            <button className="bg-[#EC7FA9] rounded hover:scale-101 active:border-[#EC7FA9] border active:bg-white active:text-[#EC7FA9] transition"
              onClick={handleReset}
              >Reset</button>
        </section>
        <form className="flex items-center text-black mt-5 p-2 rounded-lg bg-[#FFB8E0] gap-2"
        onSubmit={handleSubmit}
        >
            <label className="text-sm text-white font-bold w-36 items-center flex pl-2"><p>Remove with total number</p></label>
            <input className="w-full focus:outline-[#EC7FA9] bg-white rounded-lg px-5 h-full"
              name="numbertoremove"
              placeholder="Input number"
              value={numberToRemove}
              onChange={(e)=> setNumberToRemove(e.target.value)}
            ></input>
            <button className="bg-[#EC7FA9] w-36 h-full rounded text-sm font-bold text-white hover:scale-101 active:border-[#EC7FA9] active:border active:bg-white active:text-[#EC7FA9] transition">Remove</button>
        </form>
      </div>
    </main>
  );
}
