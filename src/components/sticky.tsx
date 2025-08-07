// sticky top-0 bg-white z-10
function StickyComponent() {
  return (
   <div className="h-[400vh]  bg-black text-white">
      <div className="sticky top-0 w-full h-screen bg-white text-black flex items-center justify-center">
        <h1 className="text-4xl">Sticky White Section</h1>
      </div>
      <div className="sticky top-0 w-full h-screen bg-red-500 flex items-center justify-center">
        <h1 className="text-4xl">Sticky Red Section</h1>
      </div>
       <div className="sticky top-0 w-full h-screen bg-blue-500 flex items-center justify-center">
        <h1 className="text-4xl">Sticky Red Section</h1>
      </div>
       <div className="sticky top-0 w-full h-screen bg-green-500 flex items-center justify-center">
        <h1 className="text-4xl">Sticky Red Section</h1>
      </div>
    </div>
  )
}

export default StickyComponent